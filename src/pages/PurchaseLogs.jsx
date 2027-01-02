import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import accszoneApi from "../services/accszoneApi";
import "../styles/purchase-logs.css";

const AccsZone = () => {
  const navigate = useNavigate();
      
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await accszoneApi.get("/categories");

        if (response.data.success) {
          setCategories(response.data.data || []);
        } else {
          setError("Unable to load categories.");
        }
      } catch (err) {
        console.error("Category loading error:", err);
        setError(
          err.response?.data?.message ||
          "Unable to load categories. Please try again."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchCategories();
  }, []);

  return (
    <div className="accszone-page">
      <div className="accszone-header">
        <h2>Digital Products</h2>
        <p>Browse our available digital product categories.</p>
      </div>

      {loading && <p>Loading categories...</p>}

      {error && <p className="accszone-error">{error}</p>}

     {!loading && !error && (
  <div className="accszone-category-grid">
    {categories.map((category) => (
      <div
        className="accszone-category-card"
        key={category.id}
        onClick={() =>
          navigate(`/digital-products/category/${category.id}`)
        }
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            navigate(`/digital-products/category/${category.id}`);
          }
        }}
      >
        {category.image && (
          <img
            src={category.image}
            alt={category.title}
            className="accszone-category-image"
          />
        )}

        <h3>{category.title}</h3>
      </div>
    ))}
  </div>
)}

      {!loading && !error && categories.length === 0 && (
        <p>No categories available.</p>
      )}
    </div>
  );
};

export default AccsZone;

