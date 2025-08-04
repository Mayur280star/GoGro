import React from 'react';
import { Link } from 'react-router-dom';
import { categories } from '../data/categories';
import './HomePage.css';

const HomePage = () => {
  return (
    <div className="home-page">
      <h1>Shop by Category</h1>
      <div className="categories-grid">
        {categories.map(category => (
          <Link 
            key={category.id} 
            to={`/category/${category.id}`} 
            className="category-card"
          >
            <div className="category-image-container">
              <img src={category.image} alt={category.name} className="category-image" />
            </div>
            <h2>{category.name}</h2>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default HomePage;
