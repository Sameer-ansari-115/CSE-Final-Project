import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

const CartPage = () => {
  const { cartItems, removeFromCart, updateQuantity, clearCart, totalItems, totalPrice } = useCart();
  const [orderPlaced, setOrderPlaced] = useState(false);

  const handlePlaceOrder = () => {
    clearCart();
    setOrderPlaced(true);
  };

  if (orderPlaced) {
    return (
      <div className="page-container">
        <div className="order-success">
          <div className="order-success-icon">🎉</div>
          <h2>Order Placed Successfully!</h2>
          <p>Thank you for your purchase. Your order is being processed.</p>
          <div className="order-success-actions">
            <Link to="/home" className="btn btn-primary" style={{ width: 'auto' }}>
              Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    );
  }

  if (cartItems.length === 0) {
    return (
      <div className="page-container">
        <div className="empty-state">
          <div className="empty-icon">🛒</div>
          <h3>Your cart is empty</h3>
          <p>Looks like you haven't added anything yet.</p>
          <Link to="/home" className="btn btn-primary" style={{ width: 'auto', marginTop: 20 }}>
            Start Shopping
          </Link>
        </div>
      </div>
    );
  }

  const tax = totalPrice * 0.08;
  const grandTotal = totalPrice + tax;

  return (
    <div className="page-container">
      <div className="cart-page-header">
        <div>
          <h2 className="section-title">Shopping Cart</h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginTop: 4 }}>
            {totalItems} item{totalItems !== 1 ? 's' : ''} in your cart
          </p>
        </div>
        <button className="btn btn-outline btn-sm" onClick={clearCart}>
          🗑️ Clear Cart
        </button>
      </div>

      <div className="cart-page-layout">
        <div className="cart-items-section">
          {cartItems.map((item) => (
            <div key={item._id} className="cart-page-item">
              <img
                src={item.image}
                alt={item.name}
                className="cart-page-item-img"
                onError={(e) => {
                  e.target.src = 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=200&q=80';
                }}
              />
              <div className="cart-page-item-details">
                <h3>{item.name}</h3>
                <p>{item.description?.slice(0, 80)}...</p>
                <span className="cart-page-unit-price">${Number(item.price).toFixed(2)} each</span>
              </div>
              <div className="cart-page-item-controls">
                <div className="qty-stepper">
                  <button className="qty-btn" onClick={() => updateQuantity(item._id, item.quantity - 1)}>−</button>
                  <span className="qty-value">{item.quantity}</span>
                  <button className="qty-btn" onClick={() => updateQuantity(item._id, item.quantity + 1)}>+</button>
                </div>
                <span className="cart-page-line-total">${(item.price * item.quantity).toFixed(2)}</span>
                <button className="cart-page-remove" onClick={() => removeFromCart(item._id)}>Remove</button>
              </div>
            </div>
          ))}
        </div>

        <div className="cart-summary-card">
          <h3>Order Summary</h3>
          <div className="summary-lines">
            <div className="summary-line">
              <span>Subtotal ({totalItems} items)</span>
              <span>${totalPrice.toFixed(2)}</span>
            </div>
            <div className="summary-line">
              <span>Shipping</span>
              <span style={{ color: 'var(--success)', fontWeight: 600 }}>FREE</span>
            </div>
            <div className="summary-line">
              <span>Tax (8%)</span>
              <span>${tax.toFixed(2)}</span>
            </div>
            <div className="summary-divider" />
            <div className="summary-line grand-total">
              <span>Total</span>
              <span>${grandTotal.toFixed(2)}</span>
            </div>
          </div>

          <button className="btn btn-primary" onClick={handlePlaceOrder}>
            🎉 Place Order
          </button>

          <Link to="/home" className="btn btn-outline" style={{ marginTop: 10, display: 'flex', justifyContent: 'center' }}>
            ← Continue Shopping
          </Link>

          <div className="trust-badges">
            <span>🔒 Secure Checkout</span>
            <span>🚚 Free Shipping</span>
            <span>↩️ Easy Returns</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CartPage;
