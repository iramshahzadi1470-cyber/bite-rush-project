import React from "react";
import ProductsMenu from "../data/products.js";
import { useNavigate } from "react-router-dom";
function FoodCategories() {
  // Get unique categories from product data
  const categories = [
    ...new Set(ProductsMenu.map((product) => product.category)),
  ];
  const navigate = useNavigate();
  return (
    <div className="bg-amber-50 py-16 px-6">
      <div className="text-center mb-10">
        <p className="text-amber-600 italic">Explore our food</p>

        <h1 className="text-3xl font-bold">FOOD CATEGORIES</h1>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
        {categories.map((category) => {
          // Find one product from this category
          const categoryProduct = ProductsMenu.find(
            (product) => product.category === category,
          );

          return (
            <div
              key={category}
              onClick={() => navigate(`/description/${categoryProduct.id}`)}
              className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl hover:-translate-y-2 transition"
            >
              <div className="h-52">
                <img
                  src={categoryProduct.image}
                  alt={category}
                  className="w-full h-full object-cover"
                />
              </div>

              <h2 className="text-xl font-bold text-center py-5">{category}</h2>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default FoodCategories;
