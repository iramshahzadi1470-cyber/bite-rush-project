import React from "react";
import ProductsMenu from "../data/products";
import ProductCard from "../components/ProductCard";
import { Link } from "react-router-dom";

function PopularItems() {
  // Get products with rating 4.5 or above
  const popularProducts = ProductsMenu.filter((bite) => bite.rating >= 4.5);

  return (
    <>
      <div className="ml-6  ">
        <div className="flex justify-end">
          <Link
            to="/menu"
            className=" text-amber-600 px-8 py-3 font-semibold hover:text-black transition duration-300"
          >
            View All Items →
          </Link>
        </div>
        <h1 className="title-font text-3xl font-bold mt-2">
          OUR POPULAR ITEMS
        </h1>
        <p className="text-amber-600 mt-2 italic">Customer Favorites</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 m-8">
        {popularProducts.map((bite) => (
          <ProductCard key={bite.id} bite={bite} />
        ))}
      </div>
    </>
  );
}

export default PopularItems;
