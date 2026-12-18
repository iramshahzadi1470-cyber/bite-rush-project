import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";

function Description() {
  const { id } = useParams();

  const [product, setProduct] = useState(null);
  const [count, setCount] = useState(1);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const response = await axios.get(
          `http://localhost:5000/api/products/${id}`,
        );

        console.log("Fetched Product:", response.data.data);

        setProduct(response.data.data);
      } catch (error) {
        console.log("Error fetching product:", error);
        setProduct(null);
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  function increaseCount() {
    setCount(count + 1);
  }

  function decreaseCount() {
    if (count > 1) {
      setCount(count - 1);
    }
  }

  if (loading) {
    return <h1 className="text-center mt-20 text-2xl">Loading...</h1>;
  }

  if (!product) {
    return <h1 className="text-center mt-20 text-2xl">Product not found!</h1>;
  }

  return (
    <div className="min-h-screen bg-amber-50 py-16 px-6">
      <div className="max-w-6xl mx-auto bg-white rounded-3xl shadow-lg p-8 grid grid-cols-1 md:grid-cols-2 gap-10">
        {/* Product Image */}
        <div className="h-96">
          <img
            src={product.image}
            alt={product.productName}
            className="w-full h-full object-cover rounded-2xl"
          />
        </div>

        {/* Product Information */}
        <div className="flex flex-col justify-center">
          <p className="text-amber-600 font-semibold uppercase">
            {product.category}
          </p>

          <h1 className="text-4xl font-bold mt-3">
            {product.productName?.trim()}
          </h1>

          <div className="mt-3">⭐ {product.rating}</div>

          <h2 className="text-2xl font-bold text-amber-600 mt-5">
            {product.price}
          </h2>

          <p className="text-gray-600 mt-5 leading-7">{product.description}</p>

          {/* Quantity Buttons */}
          <div className="flex items-center gap-4 mt-6">
            <button
              onClick={decreaseCount}
              disabled={count <= 1}
              className="w-10 h-10 flex items-center justify-center rounded-full bg-gray-800 text-gray-100 text-2xl font-bold hover:text-amber-600 disabled:opacity-40 transition"
            >
              -
            </button>

            <h1 className="text-xl font-bold w-6 text-center">{count}</h1>

            <button
              onClick={increaseCount}
              className="w-10 h-10 flex items-center justify-center rounded-full bg-amber-500 text-white text-2xl font-bold hover:bg-amber-600 transition"
            >
              +
            </button>
          </div>

          {/* Add to Cart */}
          <div className="flex gap-4 mt-8">
            <button className="bg-amber-600 text-white px-6 py-3 rounded-full hover:bg-amber-700">
              Add to Cart
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Description;
