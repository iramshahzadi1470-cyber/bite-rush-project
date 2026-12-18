import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";

function ManageProducts() {
  const [products, setProducts] = useState([]);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  async function fetchProducts() {
    try {
      const response = await axios.get("http://localhost:5000/api/products");

      setProducts(response.data.data);
    } catch (error) {
      setError("Unable to load products.");
    }
  }

  useEffect(() => {
    fetchProducts();
  }, []);

  async function deleteProduct(id) {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this product?",
    );

    if (!confirmDelete) return;

    try {
      const token = localStorage.getItem("token");

      await axios.delete(`http://localhost:5000/api/products/${id}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setProducts((previousProducts) =>
        previousProducts.filter((product) => product._id !== id),
      );
    } catch (error) {
      alert(error.response?.data?.message || "Delete failed.");
    }
  }

  return (
    <div className="min-h-screen bg-amber-50 p-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold">Manage Products</h1>
            <p className="text-gray-500 mt-2">
              View and manage your restaurant products.
            </p>
          </div>

          <Link
            to="/admin/addProduct"
            className="bg-amber-600 text-white px-5 py-3 rounded-xl"
          >
            + Add Product
          </Link>
        </div>

        {error && <p className="text-red-600 mb-4">{error}</p>}

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map((product) => (
            <div key={product._id} className="bg-white rounded-2xl shadow p-5">
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-48 object-cover rounded-xl"
              />

              <p className="text-amber-600 mt-4 text-sm">{product.category}</p>

              <h2 className="text-xl font-bold mt-1">{product.name}</h2>

              <p className="text-gray-500 text-sm mt-2">
                {product.description}
              </p>

              <div className="flex justify-between mt-4">
                <span className="font-bold">{product.price}</span>
                <span>⭐ {product.rating}</span>
              </div>

              <div className="flex gap-3 mt-5">
                <button
                  onClick={() => navigate(`/admin/editProduct/${product._id}`)}
                  className="flex-1 bg-blue-600 text-white py-2 rounded-lg"
                >
                  Edit
                </button>

                <button
                  onClick={() => deleteProduct(product._id)}
                  className="flex-1 bg-red-600 text-white py-2 rounded-lg"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>

        {!error && products.length === 0 && (
          <p className="text-center text-gray-500 mt-12">No products found.</p>
        )}
      </div>
    </div>
  );
}

export default ManageProducts;
