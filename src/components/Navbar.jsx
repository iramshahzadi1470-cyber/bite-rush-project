import React from "react";
import { ImSpoonKnife } from "react-icons/im";
import { FaCartArrowDown } from "react-icons/fa";
import { IoSearch } from "react-icons/io5";
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <header className="text-black bg-white sticky top-0 z-50 shadow-sm">
      <div className="w-full px-4 sm:px-6 lg:px-12 py-4 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2">
          <ImSpoonKnife className="text-amber-600 text-2xl" />
          <span className="text-xl sm:text-2xl font-bold text-gray-900">
            BITE RUSH
          </span>
        </Link>

        {/* Navigation Links - Hidden on Mobile */}
        <nav className="hidden md:flex items-center gap-6 text-base">
          <Link to="/" className="hover:text-amber-600 hover:underline">
            Home
          </Link>

          <Link to="/About" className="hover:text-amber-600 hover:underline">
            About
          </Link>

          <Link to="/Menu" className="hover:text-amber-600 hover:underline">
            Menu
          </Link>

          <Link to="/Contact" className="hover:text-amber-600 hover:underline">
            Contact
          </Link>
        </nav>

        {/* Action Buttons */}
        <div className="flex items-center gap-4 sm:gap-5">
          <Link to="/Search">
            <IoSearch className="text-xl sm:text-2xl text-gray-700 hover:text-amber-600" />
          </Link>

          <Link to="/Cart">
            <FaCartArrowDown className="text-xl sm:text-2xl text-gray-700 hover:text-amber-600" />
          </Link>

          <Link
            to="/Login"
            className="bg-amber-600 text-white px-4 sm:px-6 py-2 rounded-full font-medium hover:bg-amber-700 transition-all"
          >
            Login
          </Link>
        </div>
      </div>
    </header>
  );
}

export default Navbar;
