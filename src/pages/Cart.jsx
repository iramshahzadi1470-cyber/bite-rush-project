import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";

function Cart() {
  const [cart, setCart] = useState([]);

  return (
    <>
      <div className="min-h-screen bg-amber-50 py-12 px-6">
        <h1 className="text-4xl font-bold text-center mb-10">
          Your Shopping Cart
        </h1>

        {cart.length === 0 ? (
          <div className="text-center mt-20">
            <h2 className="text-2xl font-semibold">Your Cart is Empty!</h2>

            <Link
              to="/menu"
              className="inline-block mt-6 bg-amber-600 text-white px-6 py-3 rounded-full"
            >
              Order Now
            </Link>
          </div>
        ) : (
          <div className="max-w-5xl mx-auto bg-white rounded-2xl shadow-lg p-6">
            {cart.map((item) => (
              <div
                key={item.id}
                className="flex flex-col md:flex-row items-center justify-between gap-6 border-b py-6"
              >
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-28 h-28 object-cover rounded-xl"
                />

                <div className="flex-1 text-center md:text-left">
                  <h2 className="text-xl font-bold">{item.name}</h2>

                  <p className="text-amber-600 font-semibold mt-2">
                    Rs. {item.price}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </>
  );
}

export default Cart;
