import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import API from '../api/axios';

const AddProductPage = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: '', price: '', description: '', image: '',
  });
  const [message, setMessage] = useState({ text: '', type: '' });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage({ text: '', type: '' });

    try {
      await API.post('/products', formData);
      setMessage({ text: '✅ Product added successfully!', type: 'success' });
      setTimeout(() => navigate('/admin'), 900);
    } catch (err) {
      setMessage({
        text: '❌ ' + (err.response?.data?.message || 'Failed to add product.'),
        type: 'error',
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="form-page">
      <div className="form-container">
        <h2>➕ Add New Product</h2>
        <p className="form-subtitle">Fill in the details to add a product to your store.</p>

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
              placeholder="e.g. Wireless Headphones"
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
              placeholder="e.g. 29.99"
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
              placeholder="Brief product description..."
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
              placeholder="https://example.com/image.jpg"
              value={formData.image}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-actions">
            <button type="submit" className="btn btn-success" disabled={loading}>
              {loading ? 'Adding...' : '✅ Add Product'}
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

export default AddProductPage;
