import React, { useState } from "react";
import { Link } from "react-router-dom";
import { ImSpoonKnife } from "react-icons/im";
import { useNavigate } from "react-router-dom";
import axios from "axios";
function Login() {
  const navigate = useNavigate();
  const [formdata, setFormdata] = useState({
    email: "",
    password: "",
  });
  function handleInputs(e) {
    setFormdata({
      ...formdata,
      [e.target.name]: e.target.value,
    });
  }

  async function handleLogin(e) {
    e.preventDefault();

    try {
      const response = await axios.post(
        "http://localhost:5000/api/user/login",
        formdata,
      );

      if (response.data.success) {
        // Save JWT token
        localStorage.setItem("token", response.data.token);

        // Save user role
        localStorage.setItem("role", response.data.role);

        alert("Login successful!");

        // Redirect according to role
        if (response.data.role === "admin") {
          navigate("/admin/dashboard");
        } else {
          navigate("/");
        }
      }

      setFormdata({
        email: "",
        password: "",
      });
    } catch (error) {
      alert(error.response?.data?.message || "Login failed");
    }
  }

  return (
    <>
      <div className="min-h-screen flex items-center justify-center bg-amber-50 px-4 py-10">
        <form
          onSubmit={handleLogin}
          className="bg-white w-full max-w-md p-8 md:p-10 rounded-2xl shadow-xl border border-amber-100"
        >
          {/* Logo */}
          <div className="text-center mb-8">
            <div className="flex items-center justify-center gap-2">
              <ImSpoonKnife className="text-amber-600" />
              <h1 className="text-2xl title-font font-bold text-gray-900">
                BITE RUSH
              </h1>
            </div>
            <h2 className="text-2xl font-bold text-gray-800 mt-5">
              Welcome Back!
            </h2>

            <p className="text-gray-500 text-sm mt-2">
              Login to enjoy your favourite food.
            </p>
          </div>

          {/* Email */}
          <div className="mb-5">
            <label className="block text-gray-700 font-medium mb-2">
              Email Address
            </label>

            <input
              onChange={handleInputs}
              className="w-full border border-gray-300 rounded-xl px-4 py-3 outline-none focus:border-amber-500 focus:ring-2 focus:ring-amber-100 transition"
              type="email"
              value={formdata.email}
              name="email"
              placeholder="Enter your email"
            />
          </div>

          {/* Password */}
          <div className="mb-3">
            <label className="block text-gray-700 font-medium mb-2">
              Password
            </label>

            <input
              onChange={handleInputs}
              className="w-full border border-gray-300 rounded-xl px-4 py-3 outline-none focus:border-amber-500 focus:ring-2 focus:ring-amber-100 transition"
              type="password"
              value={formdata.password}
              name="password"
              placeholder="Enter your password"
            />
          </div>

          {/* Forgot Password */}
          <div className="text-right mb-6">
            <a
              href="#"
              className="text-sm text-amber-600 hover:text-amber-700 font-medium"
            >
              Forgot Password?
            </a>
          </div>

          {/* Login Button */}
          <button
            type="submit"
            className="w-full bg-amber-600 hover:bg-amber-700 text-white font-semibold py-3 rounded-xl transition duration-300 shadow-md hover:shadow-lg"
          >
            Login
          </button>

          {/* Register Link */}
          <p className="text-center text-gray-500 text-sm mt-7">
            Don't have an account?
            <Link
              to="/Register"
              className="text-amber-600 font-semibold ml-1 hover:underline"
            >
              Register Now
            </Link>
          </p>
        </form>
      </div>
    </>
  );
}

export default Login;
