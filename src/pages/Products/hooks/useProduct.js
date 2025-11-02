import React, { useEffect, useMemo, useState } from "react";
import { useStoreContext } from "@/context/useStoreContext";

export const useProduct = () => {
  const { addToCart, dummyProducts } = useStoreContext();
  const [category, setCategory] = useState([]);
  const [type, setType] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState(dummyProducts);
  const [currentPage, setCurrentPage] = useState(1);
  const [availableTypes, setAvailableTypes] = useState([]);
  const [query, setSearchQuery] = useState("");
  const itemsPerPage = 8;

  const allCategories = useMemo(
    () => ["Curry", "Pizza", "Rice", "Deserts", "Drinks", "Fruits"],
    []
  );

  useEffect(() => {
    const selectedCat = category.length > 0 ? category : allCategories;
    const filteredProds = dummyProducts.filter((p) =>
      selectedCat.includes(p.category)
    );
    const typeSet = new Set(filteredProds.map((p) => p.type));
    const newAvailableTypes = [...typeSet].sort();
    setAvailableTypes(newAvailableTypes);
  }, [category, allCategories]);

  useEffect(() => {
    let data = filteredProducts;
    if (query) {
      data = filteredProducts.filter((item) => item.title.includes(query));
    }
    if (type.length > 0) {
      data = data.filter((item) => type.includes(item.type));
    }
    setFilteredProducts(data);
  }, [query, type]);

  const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);

  const currentItems = filteredProducts.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const toggleFilter = (value, setState) => {
    setState((prev) =>
      prev.includes(value)
        ? prev.filter((item) => item !== value)
        : [...prev, value]
    );
  };

  return {
    category,
    setCategory,
    setSearchQuery,
    toggleFilter,
    currentItems,
    totalPages,
    type,
    setType,
    filteredProducts,
    setFilteredProducts,
    currentPage,
    setCurrentPage,
    availableTypes,
    setAvailableTypes,
    query,
    allCategories,
    addToCart,
  };
};
