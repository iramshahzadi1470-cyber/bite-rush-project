import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate, useParams, Link } from "react-router-dom";

function EditProduct() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    image: "",
    category: "",
    description: "",
    price: "",
    rating: "",
  });

  const [error, setError] = useState("");

  useEffect(() => {
    async function getProduct() {
      try {
        const response = await axios.get("http://localhost:5000/api/products");

        const product = response.data.data.find((item) => item._id === id);

        if (!product) {
          setError("Product not found.");
          return;
        }

        setFormData({
          name: product.name || "",
          image: product.image || "",
          category: product.category || "",
          description: product.description || "",
          price: product.price || "",
          rating: product.rating ?? "",
        });
      } catch (error) {
        setError("Unable to load product.");
      }
    }

    getProduct();
  }, [id]);

  function handleChange(e) {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  }

  async function handleUpdate(e) {
    e.preventDefault();

    try {
      const token = localStorage.getItem("token");

      await axios.put(
        `http://localhost:5000/api/products/${id}`,
        {
          ...formData,
          rating: Number(formData.rating),
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );

      alert("Product updated successfully!");
      navigate("/admin/products");
    } catch (error) {
      setError(error.response?.data?.message || "Update failed.");
    }
  }

  return (
    <div className="min-h-screen bg-amber-50 p-8">
      <form
        onSubmit={handleUpdate}
        className="max-w-2xl mx-auto bg-white p-8 rounded-2xl shadow space-y-5"
      >
        <Link to="/admin/products" className="text-amber-600">
          ← Back to Products
        </Link>

        <h1 className="text-3xl font-bold">Edit Product</h1>

        {error && <p className="text-red-600">{error}</p>}

        {Object.entries(formData).map(([key, value]) => (
          <div key={key}>
            <label className="block font-medium capitalize mb-2">{key}</label>

            {key === "description" ? (
              <textarea
                name={key}
                value={value}
                onChange={handleChange}
                required
                rows="4"
                className="w-full border p-3 rounded-xl"
              />
            ) : key === "category" ? (
              <select
                name={key}
                value={value}
                onChange={handleChange}
                required
                className="w-full border p-3 rounded-xl"
              >
                <option value="">Select Category</option>
                <option value="Burger">Burger</option>
                <option value="Pizza">Pizza</option>
                <option value="Wrap">Wrap</option>
                <option value="Drinks">Drinks</option>
              </select>
            ) : (
              <input
                type={key === "rating" ? "number" : "text"}
                name={key}
                value={value}
                onChange={handleChange}
                required
                className="w-full border p-3 rounded-xl"
              />
            )}
          </div>
        ))}

        <button
          type="submit"
          className="w-full bg-amber-600 text-white p-3 rounded-xl hover:bg-amber-700"
        >
          Update Product
        </button>
      </form>
    </div>
  );
}

export default EditProduct;
