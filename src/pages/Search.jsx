import React, { useState } from "react";
import ProductsMenu from "../data/products";
import ProductCard from "../components/ProductCard";

function Search() {
  const [searchTerm, setSearchTerm] = useState("");

  // Filter products
  const filteredProducts = ProductsMenu.filter(
    (product) =>
      product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.category.toLowerCase().includes(searchTerm.toLowerCase()),
  );

  return (
    <div className="min-h-screen bg-amber-50 px-6 py-12">
      {/* Heading */}
      <div className="text-center mb-10">
        <h1 className="text-3xl md:text-4xl font-bold">
          Find Your Favourite Food
        </h1>

        <p className="text-gray-500 mt-3">
          Search for delicious food at BITE RUSH!
        </p>
      </div>

      {/* Search Input */}
      <div className="max-w-2xl mx-auto mb-8">
        <input
          type="text"
          placeholder="Search burgers, pizza, wraps..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full bg-white border border-gray-200 rounded-xl px-6 py-4 outline-none focus:ring-2 focus:ring-amber-500 shadow-sm"
        />
      </div>

      {/* Popular Searches */}
      <div className="flex justify-center gap-3 flex-wrap mb-12">
        {["Burger", "Pizza", "Wrap", "Drinks"].map((category) => (
          <button
            key={category}
            onClick={() => setSearchTerm(category)}
            className="bg-white px-5 py-2 rounded-full border border-amber-200 hover:bg-amber-600 hover:text-white transition"
          >
            {category}
          </button>
        ))}
      </div>

      {/* Search Results */}
      <div className="max-w-7xl mx-auto">
        <h2 className="text-2xl font-bold mb-6">
          {searchTerm ? "Search Results" : "All Products"}
        </h2>
        {/* condition filteredProducts.length > 0 ? "Products" : "No Products" */}
        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredProducts.map((bite) => (
              <ProductCard key={bite.id} bite={bite} />
            ))}
          </div>
        ) : (
          <p className="text-center text-gray-500 py-12">
            No products found. Try another search!
          </p>
        )}
      </div>
    </div>
  );
}

export default Search;
