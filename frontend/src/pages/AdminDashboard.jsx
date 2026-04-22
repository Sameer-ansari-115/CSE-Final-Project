import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import API from '../api/axios';

const AdminDashboard = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading]   = useState(true);
  const [message, setMessage]   = useState({ text: '', type: '' });

  useEffect(() => { fetchProducts(); }, []);

  const fetchProducts = async () => {
    try {
      const res = await API.get('/products');
      setProducts(res.data);
    } catch {
      setMessage({ text: '❌ Failed to load products.', type: 'error' });
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this product? This cannot be undone.')) return;
    try {
      await API.delete(`/products/${id}`);
      setMessage({ text: '✅ Product deleted successfully.', type: 'success' });
      setProducts(products.filter((p) => p._id !== id));
    } catch (err) {
      setMessage({
        text: '❌ ' + (err.response?.data?.message || 'Delete failed.'),
        type: 'error',
      });
    }
  };

  if (loading) {
    return (
      <div className="loading-wrapper">
        <div className="spinner" />
        <p>Loading dashboard...</p>
      </div>
    );
  }

  // Calculate total value
  const totalValue = products.reduce((sum, p) => sum + Number(p.price), 0);

  return (
    <div className="page-container">
      {/* Header */}
      <div className="admin-header">
        <div className="admin-header-left">
          <h2>Admin Dashboard</h2>
          <p>Manage your product catalog</p>
        </div>
        <Link to="/admin/add-product" className="btn btn-success">
          ➕ Add New Product
        </Link>
      </div>

      {/* Stats */}
      <div className="stats-row">
        <div className="stat-card">
          <div className="stat-icon purple">📦</div>
          <div className="stat-info">
            <p>Total Products</p>
            <h3>{products.length}</h3>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon green">💰</div>
          <div className="stat-info">
            <p>Catalog Value</p>
            <h3>${totalValue.toFixed(0)}</h3>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon orange">🏷️</div>
          <div className="stat-info">
            <p>Avg. Price</p>
            <h3>${products.length ? (totalValue / products.length).toFixed(0) : 0}</h3>
          </div>
        </div>
      </div>

      {/* Message */}
      {message.text && (
        <div className={`message ${message.type}`} style={{ marginBottom: 20 }}>
          {message.text}
        </div>
      )}

      {/* Table */}
      {products.length === 0 ? (
        <div className="empty-state">
          <div className="empty-icon">📭</div>
          <h3>No products yet</h3>
          <p>Click "Add New Product" to get started.</p>
        </div>
      ) : (
        <div className="table-card">
          <div className="table-card-header">
            <h3>Product List</h3>
            <span className="section-count">{products.length} products</span>
          </div>
          <div className="admin-table-wrapper">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Image</th>
                  <th>Product Name</th>
                  <th>Price</th>
                  <th>Description</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {products.map((product) => (
                  <tr key={product._id}>
                    <td>
                      <img
                        className="product-thumb"
                        src={product.image}
                        alt={product.name}
                        onError={(e) => {
                          e.target.src = 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=100&q=80';
                        }}
                      />
                    </td>
                    <td className="product-name-cell">{product.name}</td>
                    <td className="price-cell">${Number(product.price).toFixed(2)}</td>
                    <td style={{ maxWidth: 240, color: 'var(--text-muted)', fontSize: '0.85rem' }}>
                      {product.description.length > 80
                        ? product.description.slice(0, 80) + '...'
                        : product.description}
                    </td>
                    <td>
                      <div className="table-actions">
                        <Link
                          to={`/admin/edit-product/${product._id}`}
                          className="btn btn-warning btn-sm"
                        >
                          ✏️ Edit
                        </Link>
                        <button
                          className="btn btn-danger btn-sm"
                          onClick={() => handleDelete(product._id)}
                        >
                          🗑️ Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;
