import React, { createContext, useState, useEffect } from 'react';
import axios from 'axios';

export const ProductContext = createContext();

function ProductContextProvider({ children }) {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("all");

  // Fetch all products
  const getAllProducts = async () => {
    try {
      const res = await axios.get("https://fakestoreapi.com/products");
      setProducts(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  // Fetch categories
  const getCategories = async () => {
    try {
      const res = await axios.get("https://fakestoreapi.com/products/categories");
      setCategories(["all", ...res.data]);
    } catch (err) {
      console.error(err);
    }
  };

  // Fetch products by category
  const getProductsByCategory = async (category) => {
    try {
      const res = await axios.get(`https://fakestoreapi.com/products/category/${category}`);
      setProducts(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  // Handle category selection
  const handleCategory = (category) => {
    setSelectedCategory(category);
    if (category === "all") {
      getAllProducts();
    } else {
      getProductsByCategory(category);
    }
  };

  useEffect(() => {
    getCategories();
    getAllProducts();
  }, []);

  return (
    <ProductContext.Provider
      value={{
        products,
        categories,
        selectedCategory,
        handleCategory,
      }}
    >
      {children}
    </ProductContext.Provider>
  );
}

export default ProductContextProvider;
