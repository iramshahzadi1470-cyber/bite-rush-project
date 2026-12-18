import React from "react";
import { ImSpoonKnife } from "react-icons/im";
import { Link } from "react-router-dom";
function Footer() {
  return (
    <>
      <footer className="bg-gray-900 text-white px-8 py-10 mt-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Logo and Description */}
          <div>
            <div className="flex items-center">
              <ImSpoonKnife className="text-amber-600" />
              <h2 className="text-2xl font-bold text-amber-500">BITE RUSH </h2>
            </div>
            <p className="text-gray-400 mt-3">
              Delicious food, fresh ingredients, and fast delivery at your
              doorstep.
            </p>
          </div>
          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-3">Quick Links</h3>

            <div className="flex gap-6 text-gray-400">
              <Link to="/" className="hover:text-amber-500 cursor-pointer">
                Home
              </Link>
              <Link to="/Menu" className="hover:text-amber-500 cursor-pointer">
                Menu
              </Link>
              <Link to="/About" className="hover:text-amber-500 cursor-pointer">
                About Us
              </Link>
              <Link
                to="/Contact"
                className="hover:text-amber-500 cursor-pointer"
              >
                Contact
              </Link>
            </div>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-lg font-semibold mb-3">Contact Us</h3>

            <p className="text-gray-400 mb-2">Email: biterush@gmail.com</p>

            <p className="text-gray-400">Phone: +92 300 1234567</p>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-gray-700 mt-8 pt-5 text-center">
          <p className="text-gray-400 text-sm">
            © 2026 BITE RUSH. All Rights Reserved.
          </p>
        </div>
      </footer>
    </>
  );
}

export default Footer;
