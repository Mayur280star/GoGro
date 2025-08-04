import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import { products } from "../data/products";
import ProductDetail from "../components/ProductDetail";
import "./ProductPage.css";

const ProductPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const product = products.find((p) => p.id === parseInt(id));

  if (!product) {
    return <div className="product-not-found">Product not found</div>;
  }

  return (
    <div className="product-page">
      {/* Back Button */}
      <button onClick={() => navigate(-1)} className="back-btn">
        ← Back
      </button>

      <ProductDetail product={product} />
    </div>
  );
};

export default ProductPage;
