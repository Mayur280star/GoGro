import React from 'react';
import { Link } from 'react-router-dom';
import './LandingPage.css';

const LandingPage = () => {
  return (
    <div className="landing-page">
      <div className="hero-section" >
        <h1>Welcome to GoGro</h1>
        <p>Your local store for fresh groceries and more</p>
        <Link to="/home" className="cta-button">Shop Now</Link>
      </div>
      
      <div className="features-section">
        <div className="feature">
          <div className="feature-icon">🚚</div>
          <h3>Fast Delivery</h3>
          <p>Get your groceries delivered to your doorstep in no time</p>
        </div>
        <div className="feature">
          <div className="feature-icon">🌱</div>
          <h3>Fresh Products</h3>
          <p>Locally sourced, fresh and organic products</p>
        </div>
        <div className="feature">
          <div className="feature-icon">💰</div>
          <h3>Best Prices</h3>
          <p>Affordable prices for quality products</p>
        </div>
      </div>
    </div>
  );
};

export default LandingPage;
