// // import React, { useState, useEffect } from 'react';
// // import api from '../../services/api';
// // import Layout from '../../components/common/Layout';
// // import { Card, PageHeader, Button, Spinner, EmptyState, Table, Tr, Td, Modal, Input, Select, statusBadge } from '../../components/common/UI';
// // import { Package, Plus, Edit, Trash2 } from 'lucide-react';
// // import toast from 'react-hot-toast';

// // const empty = { productName: '', description: '', price: '', discountPrice: '', stock: '', sku: '', category: '', status: 'active' };

// // export default function VendorProducts() {
// //   const [products, setProducts] = useState([]);
// //   const [loading, setLoading] = useState(true);
// //   const [modal, setModal] = useState(false);
// //   const [editing, setEditing] = useState(null);
// //   const [form, setForm] = useState(empty);
// //   const [saving, setSaving] = useState(false);
// //   const [deleting, setDeleting] = useState(null);

// //   const load = () => {
// //     setLoading(true);
// //     api.get('/products/vendor/my-products?limit=100')
// //       .then(r => setProducts(r.data.data || []))
// //       .catch(() => toast.error('Failed to load products'))
// //       .finally(() => setLoading(false));
// //   };

// //   useEffect(() => { load(); }, []);

// //   const openAdd = () => { setEditing(null); setForm(empty); setModal(true); };
// //   const openEdit = (p) => {
// //     setEditing(p);
// //     setForm({ productName: p.productName, description: p.description, price: p.price, discountPrice: p.discountPrice || '', stock: p.stock, sku: p.sku, category: p.category, status: p.status });
// //     setModal(true);
// //   };

// //   const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

// //   const save = async () => {
// //     setSaving(true);
// //     try {
// //       const payload = {
// //         ...form,
// //         price: Number(form.price),
// //         stock: Number(form.stock),
// //         discountPrice: form.discountPrice ? Number(form.discountPrice) : undefined,
// //       };
// //       if (editing) await api.patch(`/products/${editing._id}`, payload);
// //       else await api.post('/products', payload);
// //       toast.success(editing ? 'Product updated!' : 'Product created!');
// //       setModal(false);
// //       load();
// //     } catch (err) {
// //       toast.error(err.response?.data?.message || 'Failed');
// //     } finally {
// //       setSaving(false);
// //     }
// //   };

// //   const deleteProduct = async (id) => {
// //     if (!window.confirm('Delete this product?')) return;
// //     setDeleting(id);
// //     try {
// //       await api.delete(`/products/${id}`);
// //       toast.success('Product deleted');
// //       load();
// //     } catch (err) {
// //       toast.error(err.response?.data?.message || 'Failed');
// //     } finally {
// //       setDeleting(null);
// //     }
// //   };

// //   return (
// //     <Layout>
// //       <PageHeader title="My Products" subtitle="Manage your product listings"
// //         action={<Button onClick={openAdd}><Plus size={15} /> Add Product</Button>} />

// //       <Card>
// //         {loading ? <Spinner /> : products.length === 0 ? (
// //           <EmptyState icon={Package} title="No products yet" subtitle="Add your first product to get started" />
// //         ) : (
// //           <Table headers={['Product', 'Category', 'Price', 'Discount', 'Stock', 'SKU', 'Status', 'Actions']}>
// //             {products.map(p => (
// //               <Tr key={p._id}>
// //                 <Td>
// //                   <div style={{ fontWeight: 600, maxWidth: 200 }}>{p.productName}</div>
// //                   <div style={{ fontSize: 11, color: 'var(--gray-400)', marginTop: 2, maxWidth: 200, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{p.description}</div>
// //                 </Td>
// //                 <Td style={{ fontSize: 13 }}>{p.category}</Td>
// //                 <Td style={{ fontWeight: 700 }}>₹{p.price}</Td>
// //                 <Td>{p.discountPrice ? <span style={{ color: 'var(--success)', fontWeight: 600 }}>₹{p.discountPrice}</span> : <span style={{ color: 'var(--gray-300)' }}>—</span>}</Td>
// //                 <Td>
// //                   <span style={{ fontWeight: 700, color: p.stock === 0 ? 'var(--danger)' : p.stock < 5 ? 'var(--warning)' : 'var(--gray-800)' }}>
// //                     {p.stock} {p.stock === 0 && '(Out)'}
// //                   </span>
// //                 </Td>
// //                 <Td><code style={{ fontSize: 11, background: 'var(--gray-100)', padding: '2px 6px', borderRadius: 4 }}>{p.sku}</code></Td>
// //                 <Td>{statusBadge(p.status)}</Td>
// //                 <Td>
// //                   <div style={{ display: 'flex', gap: 6 }}>
// //                     <Button size="sm" variant="ghost" onClick={() => openEdit(p)}><Edit size={13} /></Button>
// //                     <Button size="sm" variant="danger" loading={deleting === p._id} onClick={() => deleteProduct(p._id)}><Trash2 size={13} /></Button>
// //                   </div>
// //                 </Td>
// //               </Tr>
// //             ))}
// //           </Table>
// //         )}
// //       </Card>

// //       <Modal open={modal} onClose={() => setModal(false)} title={editing ? 'Edit Product' : 'Add New Product'} width={540}>
// //         <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
// //           <Input label="Product Name" value={form.productName} onChange={set('productName')} containerStyle={{ gridColumn: '1/-1' }} />
// //           <Input label="Description" value={form.description} onChange={set('description')} containerStyle={{ gridColumn: '1/-1' }} />
// //           <Input label="Price (₹)" type="number" min="0" value={form.price} onChange={set('price')} />
// //           <Input label="Discount Price (optional)" type="number" min="0" value={form.discountPrice} onChange={set('discountPrice')} />
// //           <Input label="Stock" type="number" min="0" value={form.stock} onChange={set('stock')} />
// //           <Input label="SKU" value={form.sku} onChange={set('sku')} placeholder="e.g. PROD-001" />
// //           <Input label="Category" value={form.category} onChange={set('category')} />
// //           <Select label="Status" value={form.status} onChange={set('status')}>
// //             <option value="active">Active</option>
// //             <option value="inactive">Inactive</option>
// //           </Select>
// //         </div>
// //         <div style={{ display: 'flex', gap: 10, justifyContent: 'flex-end', marginTop: 20 }}>
// //           <Button variant="ghost" onClick={() => setModal(false)}>Cancel</Button>
// //           <Button loading={saving} onClick={save}>{editing ? 'Update' : 'Create Product'}</Button>
// //         </div>
// //       </Modal>
// //     </Layout>
// //   );
// // }






import React, { useState, useEffect, useRef } from 'react';
import api from '../../services/api';
import Layout from '../../components/common/Layout';
import { Card, PageHeader, Button, Spinner, EmptyState, Table, Tr, Td, Modal, Input, Select, statusBadge } from '../../components/common/UI';
import { Package, Plus, Edit, Trash2, Upload, X, Image } from 'lucide-react';
import toast from 'react-hot-toast';

const empty = { productName: '', description: '', price: '', discountPrice: '', stock: '', sku: '', category: '', status: 'active', imageUrl: '' };
const BACKEND = 'http://localhost:5000';

export default function VendorProducts() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modal, setModal] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(empty);
  const [saving, setSaving] = useState(false);
  const [deleting, setDeleting] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [preview, setPreview] = useState(null);
  const fileRef = useRef();

  const load = () => {
    setLoading(true);
    api.get('/products/vendor/my-products?limit=100')
      .then(r => setProducts(r.data.data || []))
      .catch(() => toast.error('Failed to load products'))
      .finally(() => setLoading(false));
  };

  useEffect(() => { load(); }, []);

  const openAdd = () => { setEditing(null); setForm(empty); setPreview(null); setModal(true); };
  const openEdit = (p) => {
    setEditing(p);
    setForm({ productName: p.productName, description: p.description, price: p.price, discountPrice: p.discountPrice || '', stock: p.stock, sku: p.sku, category: p.category, status: p.status, imageUrl: p.imageUrl || '' });
    setPreview(p.imageUrl ? `${BACKEND}${p.imageUrl}` : null);
    setModal(true);
  };

  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  // Handle image upload
  const handleImageUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    // Show local preview immediately
    const localUrl = URL.createObjectURL(file);
    setPreview(localUrl);

    setUploading(true);
    try {
      const formData = new FormData();
      formData.append('image', file);

      const { data } = await api.post('/products/upload-image', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });

      setForm(prev => ({ ...prev, imageUrl: data.data.imageUrl }));
      toast.success('Image uploaded!');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Image upload failed');
      setPreview(null);
    } finally {
      setUploading(false);
    }
  };

  const removeImage = () => {
    setPreview(null);
    setForm(prev => ({ ...prev, imageUrl: '' }));
    if (fileRef.current) fileRef.current.value = '';
  };

  const save = async () => {
    setSaving(true);
    try {
      const payload = {
        ...form,
        price: Number(form.price),
        stock: Number(form.stock),
        discountPrice: form.discountPrice ? Number(form.discountPrice) : undefined,
      };
      if (editing) await api.patch(`/products/${editing._id}`, payload);
      else await api.post('/products', payload);
      toast.success(editing ? 'Product updated!' : 'Product created!');
      setModal(false);
      load();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed');
    } finally {
      setSaving(false);
    }
  };

  const deleteProduct = async (id) => {
    if (!window.confirm('Delete this product?')) return;
    setDeleting(id);
    try {
      await api.delete(`/products/${id}`);
      toast.success('Product deleted');
      load();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed');
    } finally {
      setDeleting(null);
    }
  };

  return (
    <Layout>
      <PageHeader title="My Products" subtitle="Manage your product listings"
        action={<Button onClick={openAdd}><Plus size={15} /> Add Product</Button>} />

      <Card>
        {loading ? <Spinner /> : products.length === 0 ? (
          <EmptyState icon={Package} title="No products yet" subtitle="Add your first product to get started" />
        ) : (
          <Table headers={['Image', 'Product', 'Category', 'Price', 'Discount', 'Stock', 'SKU', 'Status', 'Actions']}>
            {products.map(p => (
              <Tr key={p._id}>
                {/* Product Image */}
                <Td>
                  {p.imageUrl ? (
                    <img src={`${BACKEND}${p.imageUrl}`} alt={p.productName}
                      style={{ width: 48, height: 48, objectFit: 'cover', borderRadius: 8, border: '1px solid var(--gray-200)' }} />
                  ) : (
                    <div style={{ width: 48, height: 48, borderRadius: 8, background: `hsl(${p.productName.charCodeAt(0) * 7 % 360}, 60%, 85%)`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <Package size={20} style={{ color: `hsl(${p.productName.charCodeAt(0) * 7 % 360}, 60%, 40%)` }} />
                    </div>
                  )}
                </Td>
                <Td>
                  <div style={{ fontWeight: 600, maxWidth: 160 }}>{p.productName}</div>
                  <div style={{ fontSize: 11, color: 'var(--gray-400)', marginTop: 2, maxWidth: 160, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{p.description}</div>
                </Td>
                <Td style={{ fontSize: 13 }}>{p.category}</Td>
                <Td style={{ fontWeight: 700 }}>₹{p.price}</Td>
                <Td>{p.discountPrice ? <span style={{ color: 'var(--success)', fontWeight: 600 }}>₹{p.discountPrice}</span> : <span style={{ color: 'var(--gray-300)' }}>—</span>}</Td>
                <Td>
                  <span style={{ fontWeight: 700, color: p.stock === 0 ? 'var(--danger)' : p.stock < 5 ? 'var(--warning)' : 'var(--gray-800)' }}>
                    {p.stock} {p.stock === 0 && '(Out)'}
                  </span>
                </Td>
                <Td><code style={{ fontSize: 11, background: 'var(--gray-100)', padding: '2px 6px', borderRadius: 4 }}>{p.sku}</code></Td>
                <Td>{statusBadge(p.status)}</Td>
                <Td>
                  <div style={{ display: 'flex', gap: 6 }}>
                    <Button size="sm" variant="ghost" onClick={() => openEdit(p)}><Edit size={13} /></Button>
                    <Button size="sm" variant="danger" loading={deleting === p._id} onClick={() => deleteProduct(p._id)}><Trash2 size={13} /></Button>
                  </div>
                </Td>
              </Tr>
            ))}
          </Table>
        )}
      </Card>

      {/* Add/Edit Modal */}
      <Modal open={modal} onClose={() => setModal(false)} title={editing ? 'Edit Product' : 'Add New Product'} width={560}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>

          {/* Image Upload Section */}
          <div>
            <label style={{ display: 'block', fontSize: 13, fontWeight: 600, color: 'var(--gray-700)', marginBottom: 8 }}>Product Image</label>
            {preview ? (
              <div style={{ position: 'relative', display: 'inline-block' }}>
                <img src={preview} alt="preview" style={{ width: '100%', height: 180, objectFit: 'cover', borderRadius: 10, border: '1px solid var(--gray-200)' }} />
                <button onClick={removeImage} style={{
                  position: 'absolute', top: 8, right: 8, background: 'rgba(0,0,0,0.6)',
                  border: 'none', borderRadius: '50%', width: 28, height: 28, display: 'flex',
                  alignItems: 'center', justifyContent: 'center', cursor: 'pointer', color: 'white'
                }}><X size={14} /></button>
                {uploading && (
                  <div style={{ position: 'absolute', inset: 0, background: 'rgba(255,255,255,0.7)', display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: 10, fontSize: 13, fontWeight: 600, color: 'var(--primary)' }}>
                    Uploading...
                  </div>
                )}
              </div>
            ) : (
              <div onClick={() => fileRef.current?.click()} style={{
                border: '2px dashed var(--gray-300)', borderRadius: 10, padding: '32px 20px',
                textAlign: 'center', cursor: 'pointer', transition: 'var(--transition)',
                background: 'var(--gray-50)',
              }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = 'var(--primary)'; e.currentTarget.style.background = 'var(--primary-light)'; }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--gray-300)'; e.currentTarget.style.background = 'var(--gray-50)'; }}
              >
                <Image size={32} style={{ color: 'var(--gray-400)', marginBottom: 8 }} />
                <div style={{ fontSize: 14, fontWeight: 600, color: 'var(--gray-600)' }}>Click to upload image</div>
                <div style={{ fontSize: 12, color: 'var(--gray-400)', marginTop: 4 }}>JPG, PNG, WEBP • Max 5MB</div>
              </div>
            )}
            <input ref={fileRef} type="file" accept="image/jpeg,image/png,image/webp" onChange={handleImageUpload} style={{ display: 'none' }} />
          </div>

          {/* Product Fields */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
            <Input label="Product Name" value={form.productName} onChange={set('productName')} containerStyle={{ gridColumn: '1/-1' }} />
            <Input label="Description" value={form.description} onChange={set('description')} containerStyle={{ gridColumn: '1/-1' }} />
            <Input label="Price (₹)" type="number" min="0" value={form.price} onChange={set('price')} />
            <Input label="Discount Price (optional)" type="number" min="0" value={form.discountPrice} onChange={set('discountPrice')} />
            <Input label="Stock" type="number" min="0" value={form.stock} onChange={set('stock')} />
            <Input label="SKU (unique code)" value={form.sku} onChange={set('sku')} placeholder="e.g. PROD001" />
            <Input label="Category" value={form.category} onChange={set('category')} />
            <Select label="Status" value={form.status} onChange={set('status')}>
              <option value="active">Active</option>
              <option value="inactive">Inactive</option>
            </Select>
          </div>

          <div style={{ display: 'flex', gap: 10, justifyContent: 'flex-end', marginTop: 6 }}>
            <Button variant="ghost" onClick={() => setModal(false)}>Cancel</Button>
            <Button loading={saving || uploading} onClick={save}>
              {editing ? 'Update Product' : 'Create Product'}
            </Button>
          </div>
        </div>
      </Modal>
    </Layout>
  );
}
