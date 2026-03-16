import React, { useContext } from "react";
import ProductCard from "./ProductCard";
import { ProductContext } from "../context_api/ProductContext";
import Loading from "../pages/Loading";

function ProductList() {
  let { products, isLoading, selectedCategory } = useContext(ProductContext);

  // Filter the products before mapping them
  const filteredProducts =
    selectedCategory === "All"
      ? products
      : products.filter((item) => item.category === selectedCategory);

  return (
    <div className="container">
      <h2 className="text-primary mt-2">
        {selectedCategory === "All" ? (
          "All Products"
        ) : (
          <span className="text-capitalize">{selectedCategory}</span>
        )}
      </h2>
      <p className="text-muted mb-4">
        Browse our extensive collection of high-quality items. Filter by
        category to find exactly what you're looking for.
      </p>

      <div className="row">
        {isLoading ? (
          <Loading />
        ) : filteredProducts.length > 0 ? (
          filteredProducts.map((item) => {
            return <ProductCard item={item} key={item.id} />;
          })
        ) : (
          <div className="col-12 text-center mt-5">
            <h4 className="text-muted">No products found in this category.</h4>
          </div>
        )}
      </div>
    </div>
  );
}

export default ProductList;
