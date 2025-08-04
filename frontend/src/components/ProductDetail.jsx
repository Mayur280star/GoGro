import React from 'react';
import { useCart } from '../context/CartContext';
import './ProductDetail.css';

const ProductDetail = ({ product }) => {
  const { addToCart } = useCart();

  return (
    <div className="product-detail">
      <div className="product-image-container">
        <img src={product.image} alt={product.name} className="product-image" />
      </div>
      <div className="product-info">
        <h1>{product.name}</h1>
        <p className="price">₹{product.price.toFixed(2)}</p>
        <p className="description">{product.description}</p>
        <button onClick={() => addToCart(product)} className="add-to-cart">
          Add to Cart
        </button>
      </div>
    </div>
  );
};

export default ProductDetail;
