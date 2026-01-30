import React, { useEffect, useState } from 'react';
import './CustomDesign.css';

const API_BASE = 'https://readljewelvback.onrender.com/api';

function CustomDesign() {
  const [categories, setCategories] = useState([]);
  const [categoriesLoading, setCategoriesLoading] = useState(true);
  const [categoriesError, setCategoriesError] = useState('');
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [products, setProducts] = useState([]);
  const [productsLoading, setProductsLoading] = useState(false);
  const [productsError, setProductsError] = useState('');

  // Fetch categories from backend (dynamic – from DB/Cloudinary)
  useEffect(() => {
    setCategoriesLoading(true);
    setCategoriesError('');
    fetch(`${API_BASE}/categories`)
      .then(r => r.json())
      .then(data => {
        setCategories(Array.isArray(data) ? data : []);
        setCategoriesLoading(false);
      })
      .catch(() => {
        setCategoriesError('Could not load categories.');
        setCategories([]);
        setCategoriesLoading(false);
      });
  }, []);

  // When a category is selected, fetch its products
  useEffect(() => {
    if (!selectedCategory) {
      setProducts([]);
      return;
    }
    setProductsLoading(true);
    setProductsError('');
    fetch(`${API_BASE}/products?category=${encodeURIComponent(selectedCategory.name)}`)
      .then(r => r.json())
      .then(data => {
        setProducts(Array.isArray(data) ? data : []);
        setProductsLoading(false);
      })
      .catch(() => {
        setProductsError('Could not load products.');
        setProducts([]);
        setProductsLoading(false);
      });
  }, [selectedCategory]);

  return (
    <div style={{ minHeight: '90vh', background: '#070707', color: 'white', padding: '65px 3vw' }}>
      <header style={{ paddingBottom: 24, borderBottom: '2px solid #C8A951', marginBottom: 32 }}>
        <h1 style={{ color: '#C8A951', marginBottom: 8 }}>Custom Design</h1>
      </header>

      {!selectedCategory ? (
        <>
          <h2 style={{ margin: '28px 0 16px', fontWeight: 600 }}>Categories</h2>
          {categoriesLoading && <p>Loading categories...</p>}
          {categoriesError && <p style={{ color: 'tomato' }}>{categoriesError}</p>}
          {!categoriesLoading && !categoriesError && categories.length === 0 && (
            <p style={{ color: '#aaa' }}>No categories yet. Log in as admin to add categories with name and image (Cloudinary).</p>
          )}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 24, justifyContent: 'center' }}>
            {categories.map(cat => (
              <div
                key={cat._id}
                tabIndex={0}
                role="button"
                className="category-card"
                style={{
                  background: '#181111',
                  color: '#e8cc8d',
                  border: '1px solid #C8A951',
                  borderRadius: 16,
                  padding: 18,
                  maxWidth: 200,
                  minWidth: 140,
                  boxShadow: '0 2px 9px #0004',
                  cursor: 'pointer',
                  textAlign: 'center',
                  transition: 'all .2s',
                  outline: 'none',
                  minHeight: 160,
                }}
                onClick={() => setSelectedCategory(cat)}
              >
                <img
                  src={cat.image || ''}
                  alt={cat.name}
                  style={{ width: 90, height: 90, objectFit: 'cover', borderRadius: 10, marginBottom: 13, background: '#fff1' }}
                />
                <div style={{ fontWeight: 600 }}>{cat.name}</div>
              </div>
            ))}
          </div>
        </>
      ) : (
        <>
          <button
            onClick={() => { setSelectedCategory(null); setProducts([]); }}
            style={{ background: 'none', color: '#C8A951', border: 'none', marginBottom: 15, padding: 4, cursor: 'pointer', textDecoration: 'underline' }}
          >
            ← Back to categories
          </button>
          <h3 style={{ color: '#fae8b2', marginBottom: 18, fontWeight: 500 }}>{selectedCategory.name}</h3>
          {productsLoading && <p>Loading products...</p>}
          {productsError && <p style={{ color: 'tomato' }}>{productsError}</p>}
          {!productsLoading && !productsError && products.length === 0 && (
            <p style={{ color: '#888' }}>No products in this category yet.</p>
          )}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 22, justifyContent: 'center' }}>
            {products.map(prod => (
              <div
                key={prod._id}
                style={{
                  border: '1px solid #C8A951',
                  background: '#19140c',
                  margin: 6,
                  borderRadius: 12,
                  padding: '18px 8px',
                  flex: '0 1 220px',
                  maxWidth: 250,
                }}
              >
                <img
                  src={prod.image?.startsWith('http') ? prod.image : `https://readljewelvback.onrender.com/${prod.image}`}
                  alt={prod.name}
                  style={{ width: 180, height: 120, objectFit: 'cover', borderRadius: 10, margin: 'auto auto 11px', display: 'block', background: '#fff3' }}
                />
                <div className="custom-product-name" style={{ fontWeight: 600, margin: '7px 0 3px', fontSize: 17 }}>{prod.name}</div>
                <div style={{ color: '#c1a050', fontWeight: 500, marginBottom: 4 }}>&#8377;{prod.price} &nbsp;|&nbsp; {prod.goldWeight}g</div>
                <div style={{ color: '#e8cc8d', fontSize: 14 }}>Purity: {prod.goldPurity}</div>
                {prod.description && <div className="custom-product-desc">{prod.description}</div>}
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}

export default CustomDesign;
