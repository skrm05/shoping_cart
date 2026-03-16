import React, { useState, useEffect } from "react";
import { CART_API } from "../product_api_service/cartApi";
import { CartContext } from "./CartContext";

// 1. IMPORT the context from your separated file

export default function CartContextProvider({ children }) {
  const [cartData, setCartData] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  // Load cart on mount
  async function getCartData() {
    try {
      setIsLoading(true);
      let res = await CART_API.get("/cart");
      if (res.status === 200) {
        setCartData(res.data);
      }
    } catch (error) {
      console.error("Fetch error:", error);
    } finally {
      setIsLoading(false);
    }
  }

  async function addToCart(product, price) {
    try {
      const existingItem = cartData.find(
        (item) => item.productId === product.id,
      );

      if (existingItem) {
        const newQty = existingItem.quantity + 1;
        const res = await CART_API.patch(`/cart/${existingItem.id}`, {
          quantity: newQty,
          totalPrice: newQty * price,
        });

        // Update local state by mapping through existing data
        setCartData((prev) =>
          prev.map((item) => (item.id === existingItem.id ? res.data : item)),
        );
      } else {
        const newItem = {
          productId: product.id,
          title: product.title,
          price: price,
          thumbnail: product.thumbnail,
          quantity: 1,
          totalPrice: price,
        };
        const res = await CART_API.post("/cart", newItem);

        // Append new item to local state
        setCartData((prev) => [...prev, res.data]);
      }
    } catch (error) {
      console.error("Update error:", error);
    }
  }

  useEffect(() => {
    getCartData();
  }, []);

  return (
    <CartContext.Provider
      value={{ cartData, addToCart, isLoading, setCartData }}
    >
      {children}
    </CartContext.Provider>
  );
}
