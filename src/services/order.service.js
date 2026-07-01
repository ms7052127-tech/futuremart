const Order = require('../models/Order');
const Product = require('../models/Product');
const StockLog = require('../models/StockLog');
const generateOrderNumber = require('../utils/generateOrderNumber');
const { getPagination, getPaginationMeta } = require('../utils/pagination');
const { createNotification } = require('./notification.service');

const STATUS_TRANSITIONS = {
  placed: ['confirmed', 'cancelled'],
  confirmed: ['packed', 'cancelled'],
  packed: ['shipped'],
  shipped: ['delivered'],
  delivered: [],
  cancelled: [],
};

const placeOrder = async (customerId, { items, address, paymentStatus }) => {
  const productIds = items.map((i) => i.productId);
  const products = await Product.find({ _id: { $in: productIds }, status: 'active' });

  const productMap = {};
  for (const p of products) productMap[p._id.toString()] = p;

  const orderItems = [];
  let totalAmount = 0;

  for (const item of items) {
    const product = productMap[item.productId];
    if (!product) throw { statusCode: 404, message: `Product ${item.productId} not found or inactive` };
    if (product.stock < item.quantity) {
      throw { statusCode: 400, message: `Insufficient stock for '${product.productName}'. Available: ${product.stock}, Requested: ${item.quantity}` };
    }
    const priceAtPurchase = product.discountPrice != null ? product.discountPrice : product.price;
    totalAmount += priceAtPurchase * item.quantity;
    orderItems.push({
      productId: product._id,
      vendorId: product.vendorId,
      quantity: item.quantity,
      priceAtPurchase,
      productName: product.productName,
    });
  }

  const orderNumber = generateOrderNumber();
  const order = await Order.create({ orderNumber, customerId, items: orderItems, totalAmount, address, paymentStatus });

  // Update stock and logs
  for (const item of orderItems) {
    const product = productMap[item.productId.toString()];
    const previousStock = product.stock;
    await Product.updateOne({ _id: item.productId }, { $inc: { stock: -item.quantity } });
    await StockLog.create({
      productId: item.productId,
      vendorId: item.vendorId,
      previousStock,
      newStock: previousStock - item.quantity,
      changeAmount: -item.quantity,
      changeType: 'order_placed',
      changedBy: customerId,
      orderId: order._id,
    });
  }

  // ✅ Notify customer
  await createNotification(customerId, 'order_placed', orderNumber, order._id);

  return order;
};

const updateOrderStatus = async (orderId, newStatus, updatedBy, role, cancelReason) => {
  const order = await Order.findById(orderId);
  if (!order) throw { statusCode: 404, message: 'Order not found' };

  const currentStatus = order.orderStatus;

  if (newStatus === 'cancelled' && role === 'customer') {
    if (currentStatus !== 'placed') throw { statusCode: 400, message: 'Customers can only cancel orders in placed status' };
  }

  if (role === 'vendor' && currentStatus === 'placed' && newStatus === 'delivered') {
    throw { statusCode: 400, message: 'Vendors cannot mark order as delivered directly from placed' };
  }

  if (role === 'vendor') {
    const vendorId = updatedBy.toString();
    const hasItems = order.items.some((i) => i.vendorId.toString() === vendorId);
    if (!hasItems) throw { statusCode: 403, message: 'You cannot update this order' };
  }

  const allowed = STATUS_TRANSITIONS[currentStatus] || [];
  if (!allowed.includes(newStatus)) {
    throw { statusCode: 400, message: `Invalid status transition: '${currentStatus}' → '${newStatus}'. Allowed: ${allowed.join(', ') || 'none'}` };
  }

  if (newStatus === 'cancelled') {
    for (const item of order.items) {
      const product = await Product.findById(item.productId);
      if (product) {
        const previousStock = product.stock;
        await Product.updateOne({ _id: item.productId }, { $inc: { stock: item.quantity } });
        await StockLog.create({
          productId: item.productId,
          vendorId: item.vendorId,
          previousStock,
          newStock: previousStock + item.quantity,
          changeAmount: item.quantity,
          changeType: 'order_cancelled',
          changedBy: updatedBy,
          orderId: order._id,
        });
      }
    }
    order.cancelledBy = updatedBy;
    order.cancelReason = cancelReason || 'No reason provided';
  }

  order.orderStatus = newStatus;
  await order.save();

  // ✅ Notify customer about status change
  await createNotification(order.customerId, `order_${newStatus}`, order.orderNumber, order._id);

  return order;
};

const getCustomerOrders = async (customerId, query) => {
  const { page, limit, skip } = getPagination(query);
  const { orderStatus, paymentStatus, sortBy = 'createdAt', sortOrder = 'desc' } = query;
  const filter = { customerId };
  if (orderStatus) filter.orderStatus = orderStatus;
  if (paymentStatus) filter.paymentStatus = paymentStatus;
  const sort = { [sortBy]: sortOrder === 'asc' ? 1 : -1 };
  const [orders, total] = await Promise.all([
    Order.find(filter).populate('items.productId', 'productName sku').sort(sort).skip(skip).limit(limit),
    Order.countDocuments(filter),
  ]);
  return { orders, pagination: getPaginationMeta(total, page, limit) };
};

const getVendorOrders = async (vendorId, query) => {
  const { page, limit, skip } = getPagination(query);
  const { orderStatus, sortBy = 'createdAt', sortOrder = 'desc' } = query;
  const filter = { 'items.vendorId': vendorId };
  if (orderStatus) filter.orderStatus = orderStatus;
  const sort = { [sortBy]: sortOrder === 'asc' ? 1 : -1 };
  const orders = await Order.find(filter).populate('customerId', 'name email phone').sort(sort).skip(skip).limit(limit);
  const total = await Order.countDocuments(filter);
  const vendorOrders = orders.map((order) => {
    const obj = order.toObject();
    obj.items = obj.items.filter((item) => item.vendorId.toString() === vendorId.toString());
    return obj;
  });
  return { orders: vendorOrders, pagination: getPaginationMeta(total, page, limit) };
};

const getAllOrders = async (query) => {
  const { page, limit, skip } = getPagination(query);
  const { orderStatus, paymentStatus, sortBy = 'createdAt', sortOrder = 'desc' } = query;
  const filter = {};
  if (orderStatus) filter.orderStatus = orderStatus;
  if (paymentStatus) filter.paymentStatus = paymentStatus;
  const sort = { [sortBy]: sortOrder === 'asc' ? 1 : -1 };
  const [orders, total] = await Promise.all([
    Order.find(filter).populate('customerId', 'name email').populate('items.vendorId', 'name businessName').sort(sort).skip(skip).limit(limit),
    Order.countDocuments(filter),
  ]);
  return { orders, pagination: getPaginationMeta(total, page, limit) };
};

module.exports = { placeOrder, updateOrderStatus, getCustomerOrders, getVendorOrders, getAllOrders };
