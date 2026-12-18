import React, { useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import { ImSpoonKnife } from "react-icons/im";
import { useNavigate } from "react-router-dom";
function Register() {
  const navigate = useNavigate();
  const [formdata, setFormdata] = useState({
    fullName: "",
    email: "",
    password: "",
  });
  const [error, setError] = useState("");
  function handleInputs(e) {
    setFormdata({
      ...formdata,
      [e.target.name]: e.target.value,
    });
  }
  async function handleSub(e) {
    e.preventDefault();
    setError("");

    if (formdata.password.length < 8) {
      setError("password must be alteast 8 Characters");
      return;
    }
    const regex = /[!@#$%^&*()<>?]/;
    if (!regex.test(formdata.password)) {
      setError("Password must contain any special character");
      return;
    }
    console.log("Register button clicked!");
    try {
      const response = await axios.post(
        "http://localhost:5000/api/user/register",
        formdata,
      );

      console.log(response.data);

      alert("Registration successful!");

      setFormdata({
        fullName: "",
        email: "",
        password: "",
      });

      navigate("/Login");
    } catch (error) {
      console.log(error.response?.data || error.message);
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-amber-50 px-4 py-10">
      <form
        onSubmit={handleSub}
        className="bg-white w-full max-w-md p-8 md:p-10 rounded-2xl shadow-xl border border-amber-100"
      >
        {/* Heading */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center gap-2">
            <ImSpoonKnife className="text-amber-600" />
            <h1 className="text-2xl title-font font-bold text-gray-900">
              BITE RUSH
            </h1>
          </div>

          <h2 className="text-2xl font-bold text-gray-800 mt-5">
            Create Account
          </h2>

          <p className="text-gray-500 text-sm mt-2">
            Join us and enjoy your favourite food!
          </p>
        </div>

        {/* Full Name */}
        <div className="mb-5">
          <label className="block mb-2 text-gray-700 font-medium">
            Full Name
          </label>

          <input
            type="text"
            value={formdata.fullName}
            name="fullName"
            placeholder="Enter your name"
            onChange={handleInputs}
            className="w-full border border-gray-300 rounded-xl px-4 py-3 outline-none focus:border-amber-500 focus:ring-2 focus:ring-amber-100 transition"
          />
        </div>

        {/* Email */}
        <div className="mb-5">
          <label className="block mb-2 text-gray-700 font-medium">
            Email Address
          </label>

          <input
            type="email"
            value={formdata.email}
            name="email"
            placeholder="Enter your email"
            onChange={handleInputs}
            className="w-full border border-gray-300 rounded-xl px-4 py-3 outline-none focus:border-amber-500 focus:ring-2 focus:ring-amber-100 transition"
          />
        </div>

        {/* Password */}
        <div className="mb-5">
          <label className="block mb-2 text-gray-700 font-medium">
            Password
          </label>

          <input
            type="password"
            value={formdata.password}
            name="password"
            placeholder="Enter your password"
            onChange={handleInputs}
            className="w-full border border-gray-300 rounded-xl px-4 py-3 outline-none focus:border-amber-500 focus:ring-2 focus:ring-amber-100 transition"
          />
        </div>
        {error && <p className="text-red-700">{error}</p>}
        {/* Register Button */}
        <button
          type="submit"
          className="w-full mt-2 bg-amber-600 hover:bg-amber-700 text-white font-semibold py-3 rounded-xl transition duration-300 shadow-md"
        >
          Create Account
        </button>

        {/* Login Link */}
        <p className="text-center text-gray-500 text-sm mt-7">
          Already have an account?
          <Link
            to="/Login"
            className="text-amber-600 font-semibold ml-1 hover:underline"
          >
            Login Now
          </Link>
        </p>
      </form>
    </div>
  );
}

export default Register;
