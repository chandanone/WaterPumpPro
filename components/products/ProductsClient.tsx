"use client";

import { useState } from "react";
import ProductFilter from "./ProductFilter";
import ProductGrid from "./ProductGrid";
import { Product } from "@prisma/client";
import { FilterState } from "@/types";

interface ProductsClientProps {
  products: Product[];
}

export default function ProductsClient({ products }: ProductsClientProps) {
  const [filtered, setFiltered] = useState<Product[]>(products);

  const handleFilterChange = (filters: FilterState) => {
    let result = [...products];

    // 🔎 Search
    if (filters.search) {
      result = result.filter((p) =>
        p.name.toLowerCase().includes(filters.search!.toLowerCase())
      );
    }

    // 🏷 Category
    if (filters.category) {
      result = result.filter((p) => p.category === filters.category);
    }

    // 🏭 Brand
    if (filters.brand) {
      result = result.filter((p) => p.brand === filters.brand);
    }

    // 💰 Min Price
    if (filters.minPrice !== undefined) {
      result = result.filter((p) => p.price >= filters.minPrice!);
    }

    // 💰 Max Price
    if (filters.maxPrice !== undefined) {
      result = result.filter((p) => p.price <= filters.maxPrice!);
    }

    // 🔽 Sorting
    if (filters.sortBy) {
      switch (filters.sortBy) {
        case "price-asc":
          result.sort((a, b) => a.price - b.price);
          break;

        case "price-desc":
          result.sort((a, b) => b.price - a.price);
          break;

        case "name-asc":
          result.sort((a, b) => a.name.localeCompare(b.name));
          break;

        case "name-desc":
          result.sort((a, b) => b.name.localeCompare(a.name));
          break;
      }
    }

    setFiltered(result);
  };

  return (
    <>
      <ProductFilter onFilterChange={handleFilterChange} />

      <div className="mb-4 flex items-center justify-between">
        <p className="text-sm text-gray-600">
          Showing {filtered.length} products
        </p>
      </div>

      <ProductGrid
        products={filtered}
        onAddToCart={(p) => console.log("Add to cart:", p)}
      />
    </>
  );
}
