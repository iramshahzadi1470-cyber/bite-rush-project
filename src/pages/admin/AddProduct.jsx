import React, { useState } from "react";
import axios from "axios";

function AddProduct() {
  const [formData, setFormData] = useState({
    productName: "",
    image: "",
    category: "",
    description: "",
    price: "",
    rating: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const token = localStorage.getItem("token");

      console.log("Token:", token);

      const response = await axios.post(
        "http://localhost:5000/api/products",
        formData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );

      alert("Product added successfully!");

      setFormData({
        productName: "",
        image: "",
        category: "",
        description: "",
        price: "",
        rating: "",
      });
    } catch (error) {
      console.log("Error:", error.response?.data || error.message);
      alert("Product could not be added!");
    }
  };
  return (
    <div className="min-h-screen flex justify-center items-center bg-amber-50 p-6">
      <form
        onSubmit={handleSubmit}
        className="bg-white w-full max-w-lg p-8 rounded-2xl shadow-lg space-y-4"
      >
        <h1 className="text-3xl font-bold text-center text-amber-600">
          Add New Product
        </h1>

        <input
          name="productName"
          value={formData.productName}
          onChange={handleChange}
          placeholder="Product Name"
          className="w-full border p-3 rounded-lg"
          required
        />

        <input
          name="image"
          value={formData.image}
          onChange={handleChange}
          placeholder="Image URL or path"
          className="w-full border p-3 rounded-lg"
          required
        />

        <select
          name="category"
          value={formData.category}
          onChange={handleChange}
          className="w-full border p-3 rounded-lg"
          required
        >
          <option value="">Select Category</option>
          <option value="Burger">Burger</option>
          <option value="Pizza">Pizza</option>
          <option value="Wrap">Wrap</option>
          <option value="Drinks">Drinks</option>
        </select>

        <textarea
          name="description"
          value={formData.description}
          onChange={handleChange}
          placeholder="Product Description"
          className="w-full border p-3 rounded-lg"
          required
        />

        <input
          type="text"
          name="price"
          value={formData.price}
          onChange={handleChange}
          placeholder="Price"
          className="w-full border p-3 rounded-lg"
          required
        />

        <input
          type="number"
          name="rating"
          value={formData.rating}
          onChange={handleChange}
          placeholder="Rating"
          min="0"
          max="5"
          step="0.1"
          className="w-full border p-3 rounded-lg"
        />

        <button
          type="submit"
          className="w-full bg-amber-600 text-white py-3 rounded-lg hover:bg-black transition"
        >
          Add Product
        </button>
      </form>
    </div>
  );
}

export default AddProduct;
