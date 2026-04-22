import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { CartProvider } from './context/CartContext';

import LoginPage       from './pages/LoginPage';
import SignupPage      from './pages/SignupPage';
import HomePage        from './pages/HomePage';
import CartPage        from './pages/CartPage';
import AdminDashboard  from './pages/AdminDashboard';
import AddProductPage  from './pages/AddProductPage';
import EditProductPage from './pages/EditProductPage';

import Navbar     from './components/Navbar';
import CartDrawer from './components/CartDrawer';

const UserRoute = ({ children }) => {
  const { user } = useAuth();
  if (!user) return <Navigate to="/login" />;
  if (user.role === 'admin') return <Navigate to="/admin" />;
  return children;
};

const AdminRoute = ({ children }) => {
  const { user } = useAuth();
  if (!user) return <Navigate to="/login" />;
  if (user.role !== 'admin') return <Navigate to="/home" />;
  return children;
};

const AppRoutes = () => (
  <>
    <Navbar />
    <CartDrawer />
    <Routes>
      <Route path="/"       element={<Navigate to="/login" />} />
      <Route path="/login"  element={<LoginPage />} />
      <Route path="/signup" element={<SignupPage />} />

      <Route path="/home" element={<UserRoute><HomePage /></UserRoute>} />
      <Route path="/cart" element={<UserRoute><CartPage /></UserRoute>} />

      <Route path="/admin"                  element={<AdminRoute><AdminDashboard /></AdminRoute>} />
      <Route path="/admin/add-product"      element={<AdminRoute><AddProductPage /></AdminRoute>} />
      <Route path="/admin/edit-product/:id" element={<AdminRoute><EditProductPage /></AdminRoute>} />

      <Route path="*" element={<Navigate to="/login" />} />
    </Routes>
  </>
);

const App = () => (
  <AuthProvider>
    <CartProvider>
      <Router>
        <AppRoutes />
      </Router>
    </CartProvider>
  </AuthProvider>
);

export default App;
