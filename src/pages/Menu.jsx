import React, { useState, useEffect } from "react";
import axios from "axios";
import ProductCard from "../components/ProductCard";

function Menu() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [ProductsMenu, setProductsMenu] = useState([]);

  // Fetch products from backend
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await axios.get("http://localhost:5000/api/products");

        setProductsMenu(response.data.data);
      } catch (error) {
        console.log("Error fetching products:", error);
      }
    };

    fetchProducts();
  }, []);

  const categories = ["All", "Burger", "Pizza", "Wrap", "Drinks"];

  const filteredProducts =
    selectedCategory === "All"
      ? ProductsMenu
      : ProductsMenu.filter((product) => product.category === selectedCategory);

  return (
    <>
      <section className="px-4 sm:px-6 lg:px-10 py-10">
        <div className="text-amber-600 text-center italic">what's cooking</div>

        <h1 className="text-center text-2xl sm:text-3xl lg:text-4xl font-bold">
          OUR DELICIOUS MENU
        </h1>

        <br />
        <div className="flex flex-wrap gap-3 sm:gap-4 justify-center mt-8 mb-10">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-5 sm:px-7 py-2.5 sm:py-3 rounded-full text-sm sm:text-base transition duration-300 ${
                selectedCategory === category
                  ? "bg-amber-600 text-white"
                  : "bg-black text-white hover:bg-amber-600"
              }`}
            >
              {category === "All" ? "All" : category}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 sm:gap-6 lg:gap-8">
          {filteredProducts.map((bite) => (
            <ProductCard key={bite._id} bite={bite} />
          ))}
        </div>
      </section>
    </>
  );
}

export default Menu;
