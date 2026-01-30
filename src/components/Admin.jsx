import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Admin.css';

const ADMIN_STORAGE = 'imperial_admin_token';

function fetchWithAuth(url, options = {}) {
  const token = localStorage.getItem(ADMIN_STORAGE);
  const body = options.body;
  const headers = {
    ...(options.headers || {}),
    Authorization: 'Bearer ' + token,
  };
  if (body && !(body instanceof FormData)) headers['Content-Type'] = 'application/json';
  return fetch(url, { ...options, headers });
}

function fileToBase64(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = err => reject(err);
    reader.readAsDataURL(file);
  });
}

function CategoryForm({ onSave, category }) {
  const [form, setForm] = useState(category ? { name: category.name, imageBase64: '' } : { name: '', imageBase64: '' });
  const [fileLabel, setFileLabel] = useState('Choose image');
  const [preview, setPreview] = useState(category?.image || '');
  const [saving, setSaving] = useState(false);
  async function handleChange(e) {
    if (e.target.type === 'file') {
      setFileLabel(e.target.files[0]?.name || 'Choose image');
      const base64 = await fileToBase64(e.target.files[0]);
      setForm(f => ({ ...f, imageBase64: base64 }));
      setPreview(base64);
    } else {
      setForm(f => ({ ...f, [e.target.name]: e.target.value }));
    }
  }
  async function handleSubmit(e) {
    e.preventDefault();
    if (!category?._id && !form.imageBase64) return alert('Please choose an image for the category.');
    setSaving(true);
    const payload = { name: form.name };
    if (form.imageBase64) payload.imageBase64 = form.imageBase64;
    await onSave(payload);
    setSaving(false);
  }
  return (
    <form className="admin-form-box" onSubmit={handleSubmit}>
      <div className="admin-form-row">
        <input name="name" placeholder="Category Name" value={form.name} onChange={handleChange} required />
        <label style={{ padding: '8px 12px', border: '1px solid rgba(200,169,81,0.3)', borderRadius: 8, cursor: 'pointer', color: '#C8A951', flex: '0 0 auto' }}>
          {fileLabel}
          <input name="image" type="file" accept="image/*" onChange={handleChange} style={{ display: 'none' }} />
        </label>
        {preview && <img src={preview} alt="" style={{ height: 44, width: 44, objectFit: 'cover', borderRadius: 8 }} />}
      </div>
      <button type="submit" className="admin-btn admin-btn-add" disabled={saving}>{saving ? 'Saving…' : 'Save Category'}</button>
    </form>
  );
}

function ProductForm({ onSave, product, categories }) {
  const [form, setForm] = useState(product || { name: '', category: '', price: '', goldWeight: '', goldPurity: '', description: '', imageBase64: '' });
  const [fileLabel, setFileLabel] = useState('Choose image');
  const [preview, setPreview] = useState(product?.image || '');
  const [saving, setSaving] = useState(false);
  async function handleChange(e) {
    if (e.target.type === 'file') {
      setFileLabel(e.target.files[0]?.name || 'Choose image');
      const base64 = await fileToBase64(e.target.files[0]);
      setForm(f => ({ ...f, imageBase64: base64 }));
      setPreview(base64);
    } else {
      setForm(f => ({ ...f, [e.target.name]: e.target.value }));
    }
  }
  async function handleSubmit(e) {
    e.preventDefault();
    setSaving(true);
    await onSave(form);
    setSaving(false);
  }
  return (
    <form className="admin-form-box" onSubmit={handleSubmit}>
      <div className="admin-form-row">
        <input name="name" placeholder="Product Name" value={form.name} onChange={handleChange} required />
        <select name="category" value={form.category} onChange={handleChange} required>
          <option value="">Select Category</option>
          {categories.map(c => <option value={c.name} key={c._id}>{c.name}</option>)}
        </select>
        <input name="price" type="number" step="0.01" placeholder="Price" value={form.price} onChange={handleChange} required />
        <input name="goldWeight" type="number" step="0.01" placeholder="Weight (g)" value={form.goldWeight} onChange={handleChange} required />
        <input name="goldPurity" placeholder="Purity (22K, 24K)" value={form.goldPurity} onChange={handleChange} required />
      </div>
      <div className="admin-form-row">
        <input name="description" placeholder="Description (optional)" value={form.description} onChange={handleChange} style={{ flex: '1 1 100%' }} />
        <label style={{ padding: '8px 12px', border: '1px solid rgba(200,169,81,0.3)', borderRadius: 8, cursor: 'pointer', color: '#C8A951', flex: '0 0 auto' }}>
          {fileLabel}
          <input name="image" type="file" accept="image/*" onChange={handleChange} style={{ display: 'none' }} />
        </label>
        {preview && <img src={preview} alt="" style={{ height: 44, width: 44, objectFit: 'cover', borderRadius: 8 }} />}
      </div>
      <button type="submit" className="admin-btn admin-btn-add" disabled={saving}>{saving ? 'Saving…' : 'Save Product'}</button>
    </form>
  );
}

export default function Admin() {
  const nav = useNavigate();
  const [tab, setTab] = useState('categories');

  useEffect(() => {
    if (!localStorage.getItem(ADMIN_STORAGE)) nav('/');
  }, [nav]);

  const [categories, setCategories] = useState([]);
  const [catLoading, setCatLoading] = useState(false);
  const [addCatMode, setAddCatMode] = useState(false);
  const [editCat, setEditCat] = useState(null);

  const [products, setProducts] = useState([]);
  const [prodLoading, setProdLoading] = useState(false);
  const [addProdMode, setAddProdMode] = useState(false);
  const [editProduct, setEditProduct] = useState(null);

  const [appointments, setAppointments] = useState([]);
  const [appLoading, setAppLoading] = useState(false);

  useEffect(() => { getCategories(); getProducts(); getAppointments(); }, []);
  async function getCategories() { setCatLoading(true); try { const r = await fetchWithAuth('https://readljewelvback.onrender.com/api/categories'); const data = await r.json(); setCategories(Array.isArray(data) ? data : []); } catch { setCategories([]); } setCatLoading(false); }
  async function addCategory(data) { await fetchWithAuth('https://readljewelvback.onrender.com/api/categories', { method: 'POST', body: JSON.stringify(data) }); setAddCatMode(false); getCategories(); }
  async function updateCategory(id, data) { await fetchWithAuth(`https://readljewelvback.onrender.com/api/categories/${id}`, { method: 'PUT', body: JSON.stringify(data) }); setEditCat(null); getCategories(); }
  async function deleteCategory(id) { if (window.confirm('Delete this category?')) { await fetchWithAuth(`https://readljewelvback.onrender.com/api/categories/${id}`, { method: 'DELETE' }); getCategories(); } }

  async function getProducts() { setProdLoading(true); try { const r = await fetchWithAuth('https://readljewelvback.onrender.comck.onrender.com/api/products'); const data = await r.json(); setProducts(Array.isArray(data) ? data : []); } catch { setProducts([]); } setProdLoading(false); }
  async function addProduct(data) { await fetchWithAuth('https://readljewelvback.onrender.com/api/products', { method: 'POST', body: JSON.stringify(data) }); setAddProdMode(false); getProducts(); }
  async function updateProduct(id, data) { await fetchWithAuth(`https://readljewelvback.onrender.comck.onrender.comck.onrender.com/api/products/${id}`, { method: 'PUT', body: JSON.stringify(data) }); setEditProduct(null); getProducts(); }
  async function deleteProduct(id) { if (window.confirm('Delete this product?')) { await fetchWithAuth(`https://readljewelvback.onrender.com/api/products/${id}`, { method: 'DELETE' }); getProducts(); } }
  async function getAppointments() { setAppLoading(true); try { const r = await fetchWithAuth('https://readljewelvback.onrender.com/api/appointments'); const data = await r.json(); setAppointments(Array.isArray(data) ? data : []); } catch { setAppointments([]); } setAppLoading(false); }
  async function updateAppStatus(id, status) { await fetchWithAuth(`https://readljewelvback.onrender.com/api/appointments/${id}`, { method: 'PATCH', body: JSON.stringify({ status }) }); getAppointments(); }

  return (
    <div className="admin-wrap">
      <header className="admin-header">
        <h1>Dashboard</h1>
        <div className="admin-tabs">
          <button type="button" className={`admin-tab ${tab === 'categories' ? 'active' : ''}`} onClick={() => setTab('categories')}>Categories</button>
          <button type="button" className={`admin-tab ${tab === 'products' ? 'active' : ''}`} onClick={() => setTab('products')}>Products</button>
          <button type="button" className={`admin-tab ${tab === 'appointments' ? 'active' : ''}`} onClick={() => setTab('appointments')}>Appointments</button>
        </div>
      </header>

      <section className={`admin-panel ${tab === 'categories' ? 'active' : ''}`}>
        <h2 className="admin-section-title">Categories</h2>
        {!catLoading && <button type="button" className="admin-btn admin-btn-add" onClick={() => { setAddCatMode(x => !x); setEditCat(null); }}>{addCatMode ? 'Cancel' : 'Add Category'}</button>}
        {addCatMode && <CategoryForm onSave={addCategory} />}
        {editCat && <CategoryForm category={editCat} onSave={data => updateCategory(editCat._id, data)} />}
        {catLoading && <p className="admin-loading">Loading…</p>}
        {!catLoading && categories.length === 0 && <p className="admin-empty">No categories yet.</p>}
        {!catLoading && categories.length > 0 && (
          <div className="admin-card-grid">
            {categories.map(c => (
              <div key={c._id} className="admin-card">
                <img src={c.image} alt={c.name} />
                <p className="admin-card-title">{c.name}</p>
                <div className="admin-card-actions">
                  <button type="button" className="admin-btn admin-btn-edit" onClick={() => { setEditCat(c); setAddCatMode(false); }}>Edit</button>
                  <button type="button" className="admin-btn admin-btn-delete" onClick={() => deleteCategory(c._id)}>Delete</button>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      <section className={`admin-panel ${tab === 'products' ? 'active' : ''}`}>
        <h2 className="admin-section-title">Products</h2>
        {!prodLoading && <button type="button" className="admin-btn admin-btn-add" onClick={() => { setAddProdMode(x => !x); setEditProduct(null); }}>{addProdMode ? 'Cancel' : 'Add Product'}</button>}
        {addProdMode && <ProductForm onSave={addProduct} categories={categories} />}
        {editProduct && <ProductForm product={editProduct} onSave={data => updateProduct(editProduct._id, data)} categories={categories} />}
        {prodLoading && <p className="admin-loading">Loading…</p>}
        {!prodLoading && products.length === 0 && <p className="admin-empty">No products yet.</p>}
        {!prodLoading && products.length > 0 && (
          <div className="admin-card-grid">
            {products.map(p => (
              <div key={p._id} className="admin-card">
                <img src={p.image?.startsWith('http') ? p.image : `https://readljewelvback.onrender.com/${p.image}`} alt={p.name} />
                <p className="admin-card-title">{p.name}</p>
                <p className="admin-card-meta">₹{p.price} · {p.goldWeight}g · {p.goldPurity}</p>
                {p.description && <p className="admin-card-desc">{p.description}</p>}
                <div className="admin-card-actions">
                  <button type="button" className="admin-btn admin-btn-edit" onClick={() => { setEditProduct(p); setAddProdMode(false); }}>Edit</button>
                  <button type="button" className="admin-btn admin-btn-delete" onClick={() => deleteProduct(p._id)}>Delete</button>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      <section className={`admin-panel ${tab === 'appointments' ? 'active' : ''}`}>
        <h2 className="admin-section-title">Appointments</h2>
        {appLoading && <p className="admin-loading">Loading…</p>}
        {!appLoading && appointments.length === 0 && <p className="admin-empty">No appointments yet.</p>}
        {!appLoading && appointments.length > 0 && (
          <div className="admin-appointments">
            {appointments.map(a => (
              <div key={a._id} className="admin-appt-card">
                <div className="row"><b>Name</b> {a.name}</div>
                <div className="row"><b>Email</b> {a.email}</div>
                <div className="row"><b>Phone</b> {a.phone}</div>
                <div className="row"><b>Date</b> {a.preferredDate && String(a.preferredDate).slice(0, 10)} <b>Time</b> {a.preferredTime}</div>
                {a.message && <div className="admin-appt-msg"><b>Message</b> {a.message}</div>}
                <div className="row"><b>Status</b> <span className={`admin-status ${a.status === 'Completed' ? 'admin-status-done' : 'admin-status-pending'}`}>{a.status}</span></div>
                <button type="button" className="admin-btn admin-btn-edit" style={{ marginTop: 8 }} onClick={() => updateAppStatus(a._id, a.status === 'Completed' ? 'Incomplete' : 'Completed')}>
                  Mark {a.status === 'Completed' ? 'Incomplete' : 'Completed'}
                </button>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
