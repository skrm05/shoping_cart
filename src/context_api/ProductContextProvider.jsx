import React, { useEffect, useState } from "react";
import { API } from "../product_api_service/api";
import { ProductContext } from "./ProductContext";

export default function ProductContextProvider({ children }) {
  const [products, setProducts] = useState([]);
  const [error, setError] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  // New state to track the active filter
  const [selectedCategory, setSelectedCategory] = useState("All");

  async function getProducts() {
    try {
      setIsLoading(true);
      let res = await API.get("/products");
      if (res.status === 200) {
        setProducts(res.data);
        setIsLoading(false);
      }
    } catch (error) {
      setIsLoading(false);
      setError(error.message);
    }
  }

  useEffect(() => {
    getProducts();
  }, []);

  return (
    <ProductContext.Provider
      value={{
        products,
        setProducts,
        error,
        setError,
        isLoading,
        setIsLoading,
        selectedCategory, // Expose to the app
        setSelectedCategory, // Expose to the app
      }}
    >
      {children}
    </ProductContext.Provider>
  );
}
