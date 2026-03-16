import React, { useContext } from "react";
import { ProductContext } from "../context_api/ProductContext"; // Adjust path if needed

function CategoryFilter() {
  const { products, selectedCategory, setSelectedCategory } =
    useContext(ProductContext);

  // Dynamically get unique categories from the products array
  // Set implicitly removes duplicates. We add "All" to the beginning.
  const categories = ["All", ...new Set(products.map((item) => item.category))];

  return (
    <div className="col bg-dark text-white py-3 shadow-sm">
      <div className="container d-flex align-items-center flex-wrap gap-2">
        <span className="fw-bold me-3">
          <i className="fa-solid fa-filter me-2 text-warning"></i>Filter by:
        </span>

        {categories.map((category, index) => (
          <button
            key={index}
            onClick={() => setSelectedCategory(category)}
            className={`btn rounded-pill px-4 fw-bold text-capitalize ${
              selectedCategory === category
                ? "btn-warning text-dark" // Active state style
                : "btn-outline-light" // Inactive state style
            }`}
            style={{ transition: "all 0.3s ease" }}
          >
            {category}
          </button>
        ))}
      </div>
    </div>
  );
}

export default CategoryFilter;
