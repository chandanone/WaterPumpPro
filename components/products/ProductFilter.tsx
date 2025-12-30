"use client";

import { useState } from "react";
import { Search, SlidersHorizontal } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { FilterState } from "@/types";

interface ProductFilterProps {
  onFilterChange: (filters: FilterState) => void;
}

export default function ProductFilter({ onFilterChange }: ProductFilterProps) {
  const [showFilters, setShowFilters] = useState(false);
  const [filters, setFilters] = useState({
    search: "",
    category: "",
    brand: "",
    sortBy: undefined,
    minPrice: undefined,
    maxPrice: undefined,
  });

  const categories = [
    { value: "", label: "All Categories" },
    { value: "submersible", label: "Submersible Pumps" },
    { value: "surface", label: "Surface Pumps" },
    { value: "industrial", label: "Industrial Pumps" },
    { value: "accessories", label: "Accessories" },
  ];

  const brands = [
    { value: "", label: "All Brands" },
    { value: "grundfos", label: "Grundfos" },
    { value: "franklin", label: "Franklin Electric" },
    { value: "pentair", label: "Pentair" },
    { value: "berkeley", label: "Berkeley" },
  ];

  const sortOptions = [
    { value: "", label: "Default" },
    { value: "price-asc", label: "Price: Low to High" },
    { value: "price-desc", label: "Price: High to Low" },
    { value: "name-asc", label: "Name: A to Z" },
    { value: "name-desc", label: "Name: Z to A" },
  ];

  const handleFilterChange = (key: string, value: string) => {
    const newFilters = { ...filters, [key]: value };
    setFilters(newFilters);
    onFilterChange(newFilters);
  };

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-4 mb-6">
      <div className="flex flex-col md:flex-row gap-4">
        {/* Search */}
        <div className="flex-1">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <Input
              type="text"
              placeholder="Search products..."
              value={filters.search ?? ""}
              onChange={(e) => handleFilterChange("search", e.target.value)}
              className="pl-10"
            />
          </div>
        </div>

        {/* Category */}
        <div className="w-full md:w-48">
          <Select
            options={categories}
            value={filters.category ?? ""}
            onChange={(e) => handleFilterChange("category", e.target.value)}
          />
        </div>

        {/* Sort */}
        <div className="w-full md:w-48">
          <Select
            options={sortOptions}
            value={filters.sortBy ?? ""}
            onChange={(e) => handleFilterChange("sortBy", e.target.value)}
          />
        </div>

        {/* Toggle Advanced Filters */}
        <Button variant="outline" onClick={() => setShowFilters(!showFilters)}>
          <SlidersHorizontal className="w-4 h-4 mr-2" />
          Filters
        </Button>
      </div>

      {/* Advanced Filters */}
      {showFilters && (
        <div className="mt-4 pt-4 border-t border-gray-200">
          <div className="grid md:grid-cols-3 gap-4">
            <Select
              label="Brand"
              options={brands}
              value={filters.brand ?? ""}
              onChange={(e) => handleFilterChange("brand", e.target.value)}
            />
            <div>
              <Input label="Min Price" type="number" placeholder="0" />
            </div>
            <div>
              <Input label="Max Price" type="number" placeholder="10000" />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
