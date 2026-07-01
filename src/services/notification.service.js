const Notification = require('../models/Notification');

const MESSAGES = {
  order_placed: (orderNumber) => ({
    title: '🛒 Order Placed!',
    message: `Your order ${orderNumber} has been placed successfully.`,
  }),
  order_confirmed: (orderNumber) => ({
    title: '✅ Order Confirmed!',
    message: `Your order ${orderNumber} has been confirmed by the vendor.`,
  }),
  order_packed: (orderNumber) => ({
    title: '📦 Order Packed!',
    message: `Your order ${orderNumber} is packed and ready to ship.`,
  }),
  order_shipped: (orderNumber) => ({
    title: '🚚 Order Shipped!',
    message: `Your order ${orderNumber} is on the way!`,
  }),
  order_delivered: (orderNumber) => ({
    title: '🎉 Order Delivered!',
    message: `Your order ${orderNumber} has been delivered successfully.`,
  }),
  order_cancelled: (orderNumber) => ({
    title: '❌ Order Cancelled',
    message: `Your order ${orderNumber} has been cancelled.`,
  }),
};

const createNotification = async (userId, type, orderNumber, orderId) => {
  try {
    const { title, message } = MESSAGES[type](orderNumber);
    await Notification.create({ userId, title, message, type, orderId });
  } catch (err) {
    console.error('Notification error:', err.message);
  }
};

const getUnreadCount = async (userId) => {
  return Notification.countDocuments({ userId, isRead: false });
};

const getUserNotifications = async (userId, limit = 20) => {
  return Notification.find({ userId })
    .sort({ createdAt: -1 })
    .limit(limit);
};

const markAllRead = async (userId) => {
  await Notification.updateMany({ userId, isRead: false }, { isRead: true });
};

const markOneRead = async (notificationId, userId) => {
  await Notification.findOneAndUpdate({ _id: notificationId, userId }, { isRead: true });
};

module.exports = { createNotification, getUnreadCount, getUserNotifications, markAllRead, markOneRead };
