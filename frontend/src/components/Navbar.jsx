import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import './Navbar.css';

const Navbar = () => {
  const { cartItems } = useCart();
  const { currentUser, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-brand">
          GoGro
        </Link>
        <div className="navbar-links">
          <Link to="/home" className="nav-link">
            Shop
          </Link>
          {currentUser ? (
            <>
              <span className="nav-link">Welcome, {currentUser.email}</span>
              <button onClick={handleLogout} className="nav-link logout-button">
                Logout
              </button>
            </>
          ) : (
            <Link to="/login" className="nav-link">
              Login
            </Link>
          )}
          <Link to="/cart" className="nav-link cart-link">
            Cart ({cartItems.reduce((total, item) => total + item.quantity, 0)})
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
