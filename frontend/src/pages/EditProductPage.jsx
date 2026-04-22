import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import API from '../api/axios';

const EditProductPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: '', price: '', description: '', image: '',
  });
  const [message, setMessage] = useState({ text: '', type: '' });
  const [loading, setLoading]   = useState(false);
  const [fetching, setFetching] = useState(true);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const res = await API.get('/products');
        const product = res.data.find((p) => p._id === id);
        if (product) {
          setFormData({
            name: product.name,
            price: product.price,
            description: product.description,
            image: product.image,
          });
        } else {
          setMessage({ text: '❌ Product not found.', type: 'error' });
        }
      } catch {
        setMessage({ text: '❌ Failed to load product.', type: 'error' });
      } finally {
        setFetching(false);
      }
    };
    fetchProduct();
  }, [id]);

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage({ text: '', type: '' });

    try {
      await API.put(`/products/${id}`, formData);
      setMessage({ text: '✅ Product updated successfully!', type: 'success' });
      setTimeout(() => navigate('/admin'), 900);
    } catch (err) {
      setMessage({
        text: '❌ ' + (err.response?.data?.message || 'Update failed.'),
        type: 'error',
      });
    } finally {
      setLoading(false);
    }
  };

  if (fetching) {
    return (
      <div className="loading-wrapper">
        <div className="spinner" />
        <p>Loading product...</p>
      </div>
    );
  }

  return (
    <div className="form-page">
      <div className="form-container">
        <h2>✏️ Edit Product</h2>
        <p className="form-subtitle">Update the product details below.</p>

        {message.text && (
          <div className={`message ${message.type}`}>{message.text}</div>
        )}

        {/* Image preview */}
        {formData.image && (
          <img
            src={formData.image}
            alt="Preview"
            className="image-preview"
            onError={(e) => { e.target.style.display = 'none'; }}
          />
        )}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Product Name</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>Price (USD)</label>
            <input
              type="number"
              name="price"
              value={formData.price}
              onChange={handleChange}
              required
              min="0"
              step="0.01"
            />
          </div>

          <div className="form-group">
            <label>Description</label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>Image URL</label>
            <input
              type="url"
              name="image"
              value={formData.image}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-actions">
            <button type="submit" className="btn btn-success" disabled={loading}>
              {loading ? 'Saving...' : '💾 Save Changes'}
            </button>
            <button
              type="button"
              className="btn btn-outline"
              onClick={() => navigate('/admin')}
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EditProductPage;
