import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import './ProductCard.css';

const ProductCard = ({ product }) => {
  const { addToCart } = useCart();

  return (
    <div className="product-card">
      <Link to={`/products/${product.id}`}>
        <img src={product.image} alt={product.name} className="product-image" />
        <h3>{product.name}</h3>
        <p className="price">₹{product.price.toFixed(2)}</p>
      </Link>
      <button onClick={() => addToCart(product)} className="add-to-cart">
        Add to Cart
      </button>
    </div>
  );
};

export default ProductCard;
