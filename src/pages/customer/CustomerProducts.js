import React, { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../../services/api';
import Layout from '../../components/common/Layout';
import { Card, PageHeader, Button, Spinner, EmptyState, Input, Select, Badge, Modal } from '../../components/common/UI';
import { Package, Search, ShoppingCart, Plus, Minus } from 'lucide-react';
import toast from 'react-hot-toast';

const BACKEND = 'http://localhost:5000';

export default function CustomerProducts() {
  const navigate = useNavigate();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('');
  const [sortBy, setSortBy] = useState('createdAt');
  const [sortOrder, setSortOrder] = useState('desc');
  const [cart, setCart] = useState({});
  const [cartOpen, setCartOpen] = useState(false);
  const [address, setAddress] = useState({ street: '', city: '', state: '', pincode: '' });
  const [placing, setPlacing] = useState(false);
  const [page, setPage] = useState(1);
  const [pagination, setPagination] = useState(null);

  const load = useCallback(() => {
    setLoading(true);
    const params = new URLSearchParams({ page, limit: 12, sortBy, sortOrder });
    if (search) params.set('search', search);
    if (category) params.set('category', category);
    api.get(`/products?${params}`)
      .then(r => { setProducts(r.data.data || []); setPagination(r.data.pagination); })
      .catch(() => toast.error('Failed to load products'))
      .finally(() => setLoading(false));
  }, [page, sortBy, sortOrder, search, category]);

  useEffect(() => { load(); }, [load]);

  const cartItems = Object.entries(cart).map(([id, qty]) => ({ product: products.find(p => p._id === id), qty })).filter(i => i.product && i.qty > 0);
  const cartTotal = cartItems.reduce((s, i) => s + (i.product.discountPrice || i.product.price) * i.qty, 0);
  const cartCount = Object.values(cart).reduce((s, q) => s + q, 0);

  const addToCart = (product) => {
    const cur = cart[product._id] || 0;
    if (cur >= product.stock) { toast.error('Max stock reached'); return; }
    setCart({ ...cart, [product._id]: cur + 1 });
  };

  const removeFromCart = (id) => {
    const cur = cart[id] || 0;
    if (cur <= 1) { const c = { ...cart }; delete c[id]; setCart(c); }
    else setCart({ ...cart, [id]: cur - 1 });
  };

  const placeOrder = async () => {
    if (!address.street || !address.city || !address.state || !address.pincode) { toast.error('Please fill complete address'); return; }
    setPlacing(true);
    try {
      const items = cartItems.map(i => ({ productId: i.product._id, quantity: i.qty }));
      await api.post('/orders', { items, address, paymentStatus: 'paid' });
      toast.success('Order placed successfully! 🎉');
      setCart({}); setCartOpen(false);
      navigate('/customer/orders');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to place order');
    } finally { setPlacing(false); }
  };

  const categories = [...new Set(products.map(p => p.category).filter(Boolean))];

  return (
    <Layout>
      <PageHeader title="Browse Products" subtitle="Find the best products"
        action={
          <button onClick={() => setCartOpen(true)} style={{
            display: 'flex', alignItems: 'center', gap: 6, padding: '8px 14px',
            background: 'var(--primary)', color: 'white', border: 'none', borderRadius: 8,
            fontSize: 14, fontWeight: 600, cursor: 'pointer', position: 'relative',
          }}>
            <ShoppingCart size={16} /> Cart
            {cartCount > 0 && <span style={{ position: 'absolute', top: -8, right: -8, background: 'var(--danger)', color: 'white', borderRadius: '50%', width: 18, height: 18, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 10, fontWeight: 700 }}>{cartCount}</span>}
          </button>
        }
      />

      {/* Filters */}
      <Card style={{ marginBottom: 16, padding: '12px 16px' }}>
        <div className="filters-grid" style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
          <div style={{ flex: '1 1 180px', position: 'relative', minWidth: 150 }}>
            <Search size={14} style={{ position: 'absolute', left: 9, top: '50%', transform: 'translateY(-50%)', color: 'var(--gray-400)' }} />
            <input value={search} onChange={e => { setSearch(e.target.value); setPage(1); }} placeholder="Search products..."
              style={{ width: '100%', padding: '8px 10px 8px 30px', border: '1px solid var(--gray-300)', borderRadius: 8, fontSize: 13, outline: 'none', fontFamily: 'var(--font-main)', background: 'var(--bg-input)', color: 'var(--text-primary)' }} />
          </div>
          <Select value={category} onChange={e => { setCategory(e.target.value); setPage(1); }} containerStyle={{ flex: '1 1 120px', minWidth: 120 }}>
            <option value="">All Categories</option>
            {categories.map(c => <option key={c} value={c}>{c}</option>)}
          </Select>
          <Select value={sortBy} onChange={e => setSortBy(e.target.value)} containerStyle={{ flex: '1 1 110px', minWidth: 110 }}>
            <option value="createdAt">Newest</option>
            <option value="price">Price</option>
            <option value="productName">Name</option>
          </Select>
          <Select value={sortOrder} onChange={e => setSortOrder(e.target.value)} containerStyle={{ flex: '1 1 100px', minWidth: 100 }}>
            <option value="desc">High → Low</option>
            <option value="asc">Low → High</option>
          </Select>
        </div>
      </Card>

      {/* Products Grid */}
      {loading ? <Spinner /> : products.length === 0 ? (
        <EmptyState icon={Package} title="No products found" subtitle="Try adjusting your filters" />
      ) : (
        <>
          <div className="products-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: 14, marginBottom: 20 }}>
            {products.map(p => {
              const qty = cart[p._id] || 0;
              const inCart = qty > 0;
              const hue = p.productName.charCodeAt(0) * 7 % 360;

              return (
                <Card key={p._id} style={{ padding: 0, overflow: 'hidden', transition: 'var(--transition)' }}
                  onMouseEnter={e => e.currentTarget.style.boxShadow = 'var(--shadow-md)'}
                  onMouseLeave={e => e.currentTarget.style.boxShadow = 'var(--shadow)'}
                >
                  <div style={{ height: 160, overflow: 'hidden', position: 'relative', background: `hsl(${hue}, 60%, 92%)` }}>
                    {p.imageUrl ? (
                      <img src={`${BACKEND}${p.imageUrl}`} alt={p.productName} style={{ width: '100%', height: '100%', objectFit: 'contain', padding: 8 }} onError={e => { e.target.style.display = 'none'; }} />
                    ) : (
                      <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <Package size={40} style={{ color: `hsl(${hue}, 60%, 55%)`, opacity: 0.6 }} />
                      </div>
                    )}
                    {p.discountPrice && (
                      <div style={{ position: 'absolute', top: 8, left: 8, background: 'var(--danger)', color: 'white', fontSize: 10, fontWeight: 800, padding: '2px 7px', borderRadius: 20 }}>
                        {Math.round((1 - p.discountPrice / p.price) * 100)}% OFF
                      </div>
                    )}
                  </div>

                  <div style={{ padding: '12px 14px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 4, gap: 6 }}>
                      <h3 style={{ fontSize: 13, fontWeight: 700, color: 'var(--text-primary)', lineHeight: 1.4, flex: 1 }}>{p.productName}</h3>
                      <Badge color="blue" style={{ fontSize: 10, flexShrink: 0 }}>{p.category}</Badge>
                    </div>
                    <p style={{ fontSize: 11, color: 'var(--text-muted)', marginBottom: 8, lineHeight: 1.5, display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>{p.description}</p>

                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
                      <div>
                        {p.discountPrice ? (
                          <><span style={{ fontSize: 16, fontWeight: 800, color: 'var(--text-primary)' }}>₹{p.discountPrice}</span><span style={{ fontSize: 11, color: 'var(--gray-400)', textDecoration: 'line-through', marginLeft: 5 }}>₹{p.price}</span></>
                        ) : <span style={{ fontSize: 16, fontWeight: 800, color: 'var(--text-primary)' }}>₹{p.price}</span>}
                      </div>
                      <span style={{ fontSize: 10, color: p.stock < 5 ? 'var(--danger)' : 'var(--gray-400)', fontWeight: 600 }}>
                        {p.stock === 0 ? 'Out of Stock' : `${p.stock} left`}
                      </span>
                    </div>

                    {p.stock === 0 ? (
                      <button disabled style={{ width: '100%', padding: '7px', background: 'var(--gray-100)', color: 'var(--gray-400)', border: 'none', borderRadius: 7, fontSize: 12, fontWeight: 600, cursor: 'not-allowed', fontFamily: 'var(--font-main)' }}>Out of Stock</button>
                    ) : !inCart ? (
                      <button onClick={() => addToCart(p)} style={{ width: '100%', padding: '7px', background: 'var(--primary)', color: 'white', border: 'none', borderRadius: 7, fontSize: 13, fontWeight: 600, cursor: 'pointer', fontFamily: 'var(--font-main)', transition: 'var(--transition)' }}>Add to Cart</button>
                    ) : (
                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', background: 'var(--primary-light)', borderRadius: 7, padding: '3px 8px' }}>
                        <button onClick={() => removeFromCart(p._id)} style={{ background: 'none', border: 'none', color: 'var(--primary)', cursor: 'pointer', padding: 4, display: 'flex' }}><Minus size={14} /></button>
                        <span style={{ fontWeight: 700, color: 'var(--primary)', fontSize: 14 }}>{qty}</span>
                        <button onClick={() => addToCart(p)} style={{ background: 'none', border: 'none', color: 'var(--primary)', cursor: 'pointer', padding: 4, display: 'flex' }}><Plus size={14} /></button>
                      </div>
                    )}
                  </div>
                </Card>
              );
            })}
          </div>

          {pagination && pagination.totalPages > 1 && (
            <div style={{ display: 'flex', justifyContent: 'center', gap: 8 }}>
              <Button variant="ghost" size="sm" disabled={!pagination.hasPrevPage} onClick={() => setPage(p => p - 1)}>Previous</Button>
              <span style={{ padding: '6px 12px', fontSize: 13, color: 'var(--gray-600)' }}>Page {page} of {pagination.totalPages}</span>
              <Button variant="ghost" size="sm" disabled={!pagination.hasNextPage} onClick={() => setPage(p => p + 1)}>Next</Button>
            </div>
          )}
        </>
      )}

      {/* Cart Modal */}
      <Modal open={cartOpen} onClose={() => setCartOpen(false)} title="Your Cart" width={480}>
        {cartItems.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '32px 0', color: 'var(--gray-400)' }}>
            <ShoppingCart size={36} style={{ marginBottom: 10, opacity: 0.4 }} />
            <p style={{ fontSize: 14, fontWeight: 600 }}>Your cart is empty</p>
          </div>
        ) : (
          <div>
            <div style={{ maxHeight: 240, overflowY: 'auto', marginBottom: 14 }}>
              {cartItems.map(({ product: p, qty }) => (
                <div key={p._id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px 0', borderBottom: '1px solid var(--gray-100)' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, flex: 1, overflow: 'hidden' }}>
                    <div style={{ width: 36, height: 36, borderRadius: 7, overflow: 'hidden', flexShrink: 0, background: 'var(--gray-100)' }}>
                      {p.imageUrl ? <img src={`${BACKEND}${p.imageUrl}`} alt={p.productName} style={{ width: '100%', height: '100%', objectFit: 'cover' }} /> : <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Package size={16} style={{ color: 'var(--gray-400)' }} /></div>}
                    </div>
                    <div style={{ overflow: 'hidden' }}>
                      <div style={{ fontWeight: 600, fontSize: 13, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{p.productName}</div>
                      <div style={{ fontSize: 11, color: 'var(--gray-400)' }}>₹{p.discountPrice || p.price} each</div>
                    </div>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexShrink: 0 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 6, background: 'var(--gray-100)', borderRadius: 7, padding: '3px 7px' }}>
                      <button onClick={() => removeFromCart(p._id)} style={{ background: 'none', border: 'none', cursor: 'pointer', display: 'flex', color: 'var(--gray-600)' }}><Minus size={12} /></button>
                      <span style={{ fontWeight: 700, fontSize: 13, minWidth: 14, textAlign: 'center' }}>{qty}</span>
                      <button onClick={() => addToCart(p)} style={{ background: 'none', border: 'none', cursor: 'pointer', display: 'flex', color: 'var(--gray-600)' }}><Plus size={12} /></button>
                    </div>
                    <span style={{ fontWeight: 700, fontSize: 13, minWidth: 60, textAlign: 'right' }}>₹{((p.discountPrice || p.price) * qty).toLocaleString()}</span>
                  </div>
                </div>
              ))}
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', padding: '10px 0', borderTop: '2px solid var(--gray-200)', fontWeight: 700, fontSize: 15, marginBottom: 14 }}>
              <span>Total</span>
              <span style={{ color: 'var(--primary)' }}>₹{cartTotal.toLocaleString()}</span>
            </div>

            <div style={{ marginBottom: 14 }}>
              <div style={{ fontSize: 13, fontWeight: 700, color: 'var(--gray-600)', marginBottom: 8 }}>Delivery Address</div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
                <Input placeholder="Street address" value={address.street} onChange={e => setAddress({ ...address, street: e.target.value })} containerStyle={{ gridColumn: '1/-1' }} />
                <Input placeholder="City" value={address.city} onChange={e => setAddress({ ...address, city: e.target.value })} />
                <Input placeholder="State" value={address.state} onChange={e => setAddress({ ...address, state: e.target.value })} />
                <Input placeholder="Pincode" value={address.pincode} onChange={e => setAddress({ ...address, pincode: e.target.value })} />
              </div>
            </div>

            <Button loading={placing} onClick={placeOrder} style={{ width: '100%', justifyContent: 'center', padding: 11, fontSize: 14 }}>
              Place Order • ₹{cartTotal.toLocaleString()}
            </Button>
          </div>
        )}
      </Modal>

      <style>{`
        @media (max-width: 600px) {
          .products-grid { grid-template-columns: 1fr 1fr !important; }
        }
        @media (max-width: 400px) {
          .products-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </Layout>
  );
}
