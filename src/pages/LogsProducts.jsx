import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { FiArrowLeft, FiShoppingCart } from "react-icons/fi";
import accszoneApi from "../services/accszoneApi";
import "../styles/purchase-logs.css";

const LogsProducts = () => {
  const { subcategoryId } = useParams();
  const navigate = useNavigate();

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        setError("");

        // Fetch products for the selected subcategory.
        const response = await accszoneApi.get("/listings", {
          params: {
            subcategory_id: subcategoryId,
            per_page: 100,
            include: "description",
          },
        });

        if (response.data.success) {
          setProducts(response.data.data || []);
        } else {
          setError("Unable to load products.");
        }
      } catch (err) {
        console.error("Product loading error:", err);
        setError(
          err.response?.data?.message ||
          "Unable to load products. Please try again."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, [subcategoryId]);

  const htmlToText = (html = "") => {
  const document = new DOMParser().parseFromString(
    html,
    "text/html"
  );

  const text = document.body.textContent || "";

  return text.trim().length > 500
    ? text.trim().slice(0, 500) + "..."
    : text.trim();
};

  return (
    <div className="accszone-page">

      <button
        className="accszone-back-btn"
        onClick={() => navigate(-1)}
      >
        <FiArrowLeft />
        Back
      </button>

      <div className="accszone-header">
        <h2>Products</h2>
        <p>Browse available digital products.</p>
      </div>

      {loading && <p>Loading products...</p>}

      {error && (
        <p className="accszone-error">{error}</p>
      )}

      {!loading && !error && products.length === 0 && (
        <p>No products available.</p>
      )}

      {!loading && !error && products.length > 0 && (
        <div className="accszone-product-grid">
          {products.map((product) => (
            <div
              className="accszone-product-card"
              key={product.id}
            >
              <div className="accszone-product-info">
                <h3>{product.title}</h3>

                <p>
  {product.description
    ? htmlToText(product.description)
    : "No description available."}
</p>
              </div>

              <div className="accszone-product-footer">
                <strong>
                  ₦{Number(product.price).toLocaleString("en-NG")}
                </strong>

                <span>
                  Stock: {product.available_stock ?? 0}
                </span>
              </div>

              <button
                className="accszone-buy-btn"
                onClick={() =>
                  navigate(`/digital-products/product/${product.slug}`)
                }
              >
                <FiShoppingCart />
                Buy
              </button>
            </div>
          ))}
        </div>
      )}

    </div>
  );
};

export default LogsProducts;
