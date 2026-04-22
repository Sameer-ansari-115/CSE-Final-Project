import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';

const Navbar = () => {
  const { user, logout } = useAuth();
  const { totalItems, setIsCartOpen } = useCart();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const initials = user?.name
    ? user.name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2)
    : '?';

  return (
    <nav className="navbar">
      <Link to={user?.role === 'admin' ? '/admin' : '/home'} className="navbar-brand">
        <div className="logo-icon">🛒</div>
        <span>ShopMERN</span>
      </Link>

      <div className="navbar-links">
        {user && user.role === 'user' && (
          <Link to="/home">🏠 Home</Link>
        )}

        {user && user.role === 'admin' && (
          <>
            <Link to="/admin">📊 Dashboard</Link>
            <Link to="/admin/add-product">➕ Add Product</Link>
          </>
        )}

        {!user && (
          <>
            <Link to="/login">Login</Link>
            <Link to="/signup">Sign Up</Link>
          </>
        )}

        {user && user.role === 'user' && (
          <button
            className="cart-nav-btn"
            onClick={() => setIsCartOpen(true)}
            title="Open cart"
          >
            🛒
            {totalItems > 0 && (
              <span className="cart-nav-badge">{totalItems}</span>
            )}
          </button>
        )}

        {user && (
          <>
            <div className="navbar-user">
              <div className="avatar">{initials}</div>
              <span>{user.name}</span>
              <span className={`role-badge ${user.role}`}>{user.role}</span>
            </div>
            <button className="btn-logout" onClick={handleLogout}>
              Logout
            </button>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
