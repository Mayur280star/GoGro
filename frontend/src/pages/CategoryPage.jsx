import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import { categories } from "../data/categories";
import { products } from "../data/products";
import ProductList from "../components/ProductList";
import "./CategoryPage.css";

const CategoryPage = () => {
  const { categoryId } = useParams();
  const navigate = useNavigate();
  const category = categories.find((c) => c.id === parseInt(categoryId));
  const categoryProducts = products.filter(
    (p) => p.categoryId === parseInt(categoryId)
  );

  if (!category) {
    return <div>Category not found</div>;
  }

  return (
    <div className="category-page">
      {/* Back button */}
      <button onClick={() => navigate(-1)} className="back-btn">
        ← Back
      </button>

      <h1>{category.name}</h1>
      <p className="category-description">{category.description}</p>
      <ProductList products={categoryProducts} />
    </div>
  );
};

export default CategoryPage;
