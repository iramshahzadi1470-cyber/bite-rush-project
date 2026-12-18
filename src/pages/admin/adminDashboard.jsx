import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { ImSpoonKnife } from "react-icons/im";
import {
  MdDashboard,
  MdAddBox,
  MdInventory,
  MdLogout,
  MdRestaurant,
} from "react-icons/md";

function AdminDashboard() {
  const navigate = useNavigate();

  function handleLogout() {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    navigate("/Login");
  }

  return (
    <div className="min-h-screen bg-amber-50">
      {/* Sidebar */}
      <aside className="fixed left-0 top-0 h-full w-64 bg-gray-950 text-white p-6">
        <div className="flex items-center gap-2 text-2xl font-bold mb-12">
          <ImSpoonKnife className="text-amber-500" />
          BITE RUSH
        </div>

        <nav className="space-y-4">
          <Link
            to="/admin/dashboard"
            className="flex items-center gap-3 p-3 rounded-lg bg-amber-600"
          >
            <MdDashboard size={22} />
            Dashboard
          </Link>

          <Link
            to="/admin/addProduct"
            className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-800"
          >
            <MdAddBox size={22} />
            Add Product
          </Link>

          <Link
            to="/admin/products"
            className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-800"
          >
            <MdInventory size={22} />
            Manage Products
          </Link>
        </nav>

        <button
          onClick={handleLogout}
          className="absolute bottom-8 left-6 flex items-center gap-3 text-red-400 hover:text-red-300"
        >
          <MdLogout size={22} />
          Logout
        </button>
      </aside>

      {/* Main Content */}
      <main className="ml-64 p-10">
        <h1 className="text-3xl font-bold text-gray-900">Admin Dashboard</h1>

        <p className="text-gray-500 mt-2">
          Welcome to your BITE RUSH management panel.
        </p>

        <div className="grid grid-cols-3 gap-6 mt-10">
          <div className="bg-white p-7 rounded-2xl shadow">
            <MdRestaurant className="text-amber-600 text-4xl" />
            <h2 className="text-gray-500 mt-4">Manage Products</h2>
            <Link to="/admin/products" className="text-2xl font-bold">
              View Products
            </Link>
          </div>

          <div className="bg-white p-7 rounded-2xl shadow">
            <MdAddBox className="text-green-600 text-4xl" />
            <h2 className="text-gray-500 mt-4">Add New Products</h2>
            <Link to="/admin/addProduct" className="text-2xl font-bold">
              Add Product
            </Link>
          </div>

          <div className="bg-white p-7 rounded-2xl shadow">
            <MdDashboard className="text-blue-600 text-4xl" />
            <h2 className="text-gray-500 mt-4">Admin Panel</h2>
            <p className="text-2xl font-bold">BITE RUSH</p>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-8 mt-10 shadow">
          <h2 className="text-xl font-bold mb-3">Quick Actions</h2>

          <div className="flex gap-4">
            <Link
              to="/admin/addProduct"
              className="bg-amber-600 text-white px-6 py-3 rounded-xl hover:bg-amber-700"
            >
              + Add Product
            </Link>

            <Link
              to="/admin/products"
              className="border border-gray-300 px-6 py-3 rounded-xl hover:bg-gray-100"
            >
              View All Products
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}

export default AdminDashboard;
