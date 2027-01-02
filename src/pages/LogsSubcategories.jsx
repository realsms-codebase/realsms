// import React, { useEffect, useState } from "react";
// import { useParams, useNavigate } from "react-router-dom";
// import { FiArrowLeft, FiGrid } from "react-icons/fi";
// import accszoneApi from "../services/accszoneApi";
// import "../styles/purchase-logs.css";

// const AccsZoneSubcategories = () => {
//   const { categoryId } = useParams();
//   const navigate = useNavigate();

//   const [category, setCategory] = useState(null);
//   const [subcategories, setSubcategories] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState("");

//   useEffect(() => {
//     const fetchSubcategories = async () => {
//       try {
//         setLoading(true);
//         setError("");

//         const response = await accszoneApi.get(
//           `/categories/${categoryId}/subcategories`
//         );

//         if (response.data.success) {
//           setCategory(response.data.data.category);
//           setSubcategories(response.data.data.subcategories || []);
//         } else {
//           setError("Unable to load subcategories.");
//         }
//       } catch (err) {
//         console.error("Subcategory error:", err);

//         setError(
//           err.response?.data?.message ||
//           "Unable to load subcategories. Please try again."
//         );
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchSubcategories();
//   }, [categoryId]);

//   return (
//     <div className="accszone-page">

//       <button
//         className="accszone-back-btn"
//         onClick={() => navigate("/purchase-logs")}
//       >
//         <FiArrowLeft />
//         Back to Categories
//       </button>

//       <div className="accszone-header">
//         <h2>
//           {category?.title || "Subcategories"}
//         </h2>

//         <p>Browse available subcategories.</p>
//       </div>

//       {loading && <p>Loading subcategories...</p>}

//       {error && (
//         <p className="accszone-error">{error}</p>
//       )}

//       {!loading && !error && (
//         <>
//           {subcategories.length > 0 ? (
//             <div
//   className="accszone-category-card"
//   key={subcategory.id}
//   onClick={() =>
//     navigate(`/digital-products/subcategory/${subcategory.id}`)
//   }
//   role="button"
//   tabIndex={0}
//   onKeyDown={(e) => {
//     if (e.key === "Enter" || e.key === " ") {
//       e.preventDefault();
//       navigate(`/digital-products/subcategory/${subcategory.id}`);
//     }
//   }}
// >
//   <div className="accszone-subcategory-icon">
//     <FiGrid />
//   </div>

//   <h3>{subcategory.title}</h3>
// </div>
//               ))}
//             </div>
//           ) : (
//             <p>No subcategories available.</p>
//           )}
//         </>
//       )}

//     </div>
//   );
// };

// export default AccsZoneSubcategories;



import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { FiArrowLeft, FiGrid } from "react-icons/fi";
import accszoneApi from "../services/accszoneApi";
import "../styles/purchase-logs.css";

const AccsZoneSubcategories = () => {
  const { categoryId } = useParams();
  const navigate = useNavigate();

  const [category, setCategory] = useState(null);
  const [subcategories, setSubcategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchSubcategories = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await accszoneApi.get(
          `/categories/${categoryId}/subcategories`
        );

        if (response.data.success) {
          setCategory(response.data.data.category);
          setSubcategories(
            response.data.data.subcategories || []
          );
        } else {
          setError("Unable to load subcategories.");
        }
      } catch (err) {
        console.error("Subcategory error:", err);

        setError(
          err.response?.data?.message ||
          "Unable to load subcategories. Please try again."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchSubcategories();
  }, [categoryId]);

  const handleSubcategoryClick = (subcategoryId) => {
    navigate(`/digital-products/subcategory/${subcategoryId}`);
  };

  return (
    <div className="accszone-page">

      <button
        className="accszone-back-btn"
        onClick={() => navigate("/digital-products")}
      >
        <FiArrowLeft />
        Back to Categories
      </button>

      <div className="accszone-header">
        <h2>{category?.title || "Subcategories"}</h2>
        <p>Browse available subcategories.</p>
      </div>

      {loading && <p>Loading subcategories...</p>}

      {error && (
        <p className="accszone-error">{error}</p>
      )}

      {!loading && !error && (
        <>
          {subcategories.length > 0 ? (
            <div className="accszone-category-grid">

              {subcategories.map((subcategory) => (
                <div
                  className="accszone-category-card"
                  key={subcategory.id}
                  onClick={() =>
                    handleSubcategoryClick(subcategory.id)
                  }
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (
                      e.key === "Enter" ||
                      e.key === " "
                    ) {
                      e.preventDefault();
                      handleSubcategoryClick(subcategory.id);
                    }
                  }}
                >
                  <div className="accszone-subcategory-icon">
                    <FiGrid />
                  </div>

                  <h3>{subcategory.title}</h3>
                </div>
              ))}

            </div>
          ) : (
            <p>No subcategories available.</p>
          )}
        </>
      )}

    </div>
  );
};

export default AccsZoneSubcategories;
