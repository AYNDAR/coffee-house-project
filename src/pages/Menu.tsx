// src/pages/Menu.tsx
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { coffeeData } from "../data/coffeeData";
import { useCart } from "../hooks/useCart";
import Button from "../assets/components/ui/Button";
import { ShoppingCart, Filter, X } from "lucide-react";

function Menu() {
  const { addToCart } = useCart();
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [priceRange, setPriceRange] = useState("all");
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  // Get unique categories
  const categories = [
    "all",
    ...new Set(coffeeData.map((item) => item.category)),
  ];

  // Filter products
  const filteredProducts = coffeeData.filter((product) => {
    if (selectedCategory !== "all" && product.category !== selectedCategory)
      return false;
    if (priceRange === "under15" && product.price >= 15) return false;
    if (priceRange === "15to20" && (product.price < 15 || product.price > 20))
      return false;
    if (priceRange === "over20" && product.price <= 20) return false;
    return true;
  });

  return (
    <div className="min-h-screen bg-white pt-20">
      <div className="container mx-auto px-4 py-12">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl md:text-5xl font-bold text-[#5b2d1f] mb-4">
            Our Coffee Menu
          </h1>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Explore our carefully curated selection of premium coffee blends,
            roasted to perfection.
          </p>
        </motion.div>

        {/* Filter Bar - Desktop */}
        <div className="hidden md:flex justify-between items-center mb-8 gap-4 flex-wrap">
          <div className="flex gap-3">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-full capitalize transition-colors ${
                  selectedCategory === cat
                    ? "bg-[#8B4513] text-white"
                    : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
          <select
            value={priceRange}
            onChange={(e) => setPriceRange(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 focus:outline-none focus:border-[#8B4513]"
          >
            <option value="all">All Prices</option>
            <option value="under15">Under $15</option>
            <option value="15to20">$15 - $20</option>
            <option value="over20">Over $20</option>
          </select>
        </div>

        {/* Mobile Filter Toggle */}
        <div className="md:hidden mb-6">
          <button
            onClick={() => setIsFilterOpen(!isFilterOpen)}
            className="flex items-center gap-2 px-4 py-2 bg-gray-100 rounded-lg text-gray-700"
          >
            <Filter className="w-4 h-4" />
            Filter & Sort
          </button>
        </div>

        {/* Mobile Filter Panel */}
        <AnimatePresence>
          {isFilterOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden mb-6 overflow-hidden bg-gray-50 rounded-lg p-4"
            >
              <div className="flex justify-between items-center mb-3">
                <h3 className="font-semibold text-[#5b2d1f]">
                  Filter by Category
                </h3>
                <button onClick={() => setIsFilterOpen(false)}>
                  <X className="w-4 h-4 text-gray-500" />
                </button>
              </div>
              <div className="flex flex-wrap gap-2 mb-4">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`px-3 py-1 rounded-full text-sm capitalize ${
                      selectedCategory === cat
                        ? "bg-[#8B4513] text-white"
                        : "bg-white text-gray-700 border border-gray-300"
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
              <h3 className="font-semibold text-[#5b2d1f] mb-2">Price Range</h3>
              <select
                value={priceRange}
                onChange={(e) => setPriceRange(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg text-gray-700"
              >
                <option value="all">All Prices</option>
                <option value="under15">Under $15</option>
                <option value="15to20">$15 - $20</option>
                <option value="over20">Over $20</option>
              </select>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Products Grid */}
        {filteredProducts.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-gray-500 text-lg">
              No products match your filters.
            </p>
            <button
              onClick={() => {
                setSelectedCategory("all");
                setPriceRange("all");
              }}
              className="mt-4 text-[#8B4513] underline"
            >
              Clear filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProducts.map((product, index) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                className="bg-white border border-gray-100 rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="h-48 bg-linear-to-br from-amber-100 to-amber-200 flex items-center justify-center">
                  <span className="text-6xl">☕</span>
                </div>
                <div className="p-6">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="text-xl font-bold text-[#5b2d1f]">
                      {product.name}
                    </h3>
                    {product.isBestSeller && (
                      <span className="text-xs bg-[#8B4513] text-white px-2 py-1 rounded-full">
                        Best Seller
                      </span>
                    )}
                  </div>
                  <p className="text-gray-600 text-sm mb-4">
                    {product.description}
                  </p>
                  {product.bestFor && (
                    <div className="flex flex-wrap gap-2 mb-4">
                      {product.bestFor.map((item, i) => (
                        <span
                          key={i}
                          className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded-full"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  )}
                  <div className="flex items-center justify-between mt-4">
                    <div>
                      <span className="text-2xl font-bold text-[#8B4513]">
                        ${product.price}
                      </span>
                      <span className="text-gray-500 text-sm ml-1">/12 oz</span>
                    </div>
                    <Button
                      variant="primary"
                      size="sm"
                      onClick={() => addToCart(product)}
                      className="flex items-center gap-2"
                    >
                      <ShoppingCart className="w-4 h-4" />
                      Add
                    </Button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default Menu;
