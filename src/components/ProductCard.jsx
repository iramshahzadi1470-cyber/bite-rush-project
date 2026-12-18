import React from "react";
import { useNavigate } from "react-router-dom";

function ProductCard({ bite }) {
  const navigate = useNavigate();

  return (
    <div
      onClick={() => navigate(`/description/${bite._id}`)}
      className="border p-4 rounded-3xl hover:shadow-amber-200 hover:shadow-2xl hover:cursor-pointer"
    >
      <div className="relative h-64 w-full">
        <img
          src={bite.image}
          className="w-full h-full object-cover rounded-xl"
          alt={bite.productName}
        />
      </div>

      <h1 className="font-bold text-gray-500 mt-3">{bite.category}</h1>

      <h1 className="text-xl font-bold text-amber-600">
        {bite.productName?.trim() || "Product Name"}
      </h1>

      <p>{bite.description}</p>

      <h1 className="text-amber-600 font-semibold">Rs. {bite.price}</h1>

      <div className="flex items-center gap-1 mt-2">
        <span className="text-gray-500 ml-1">{bite.rating}</span>
        {"⭐".repeat(Math.round(Number(bite.rating) || 0))}
      </div>

      <div className="flex justify-end mt-2">
        <button className="text-white bg-amber-600 hover:bg-amber-700 px-4 py-2 rounded-full font-medium">
          Add to Cart
        </button>
      </div>
    </div>
  );
}

export default ProductCard;

// import React from "react";
// import { useNavigate } from "react-router-dom";
// function ProductCard({ bite }) {
//   const navigate = useNavigate();
//   return (
//     <>
//       <div
//         onClick={() => navigate(`/description/${bite._id}`)}
//         className="border p-4 rounded-3xl hover:shadow-amber-200 hover:shadow-2xl hover:cursor-pointer"
//       >
//         {/* Product Image */}
//         <div className="relative h-64 w-full">
//           <img
//             src={bite.image}
//             className="w-full h-full object-cover rounded-xl"
//             alt={bite.name}
//           />
//         </div>

//         {/* Product Details */}
//         <h1 className="font-bold text-gray-500 mt-3">{bite.category}</h1>

//         <h1 className="text-xl font-bold text-amber-600">{bite.name}</h1>

//         <p>{bite.description}</p>

//         <h1 className="text-amber-600 font-semibold">{bite.price}</h1>
//         <div className="flex items-center gap-1 mt-2">
//           <span className="text-gray-500 ml-1">{bite.rating}</span>
//           {"⭐".repeat(Math.round(bite.rating))}
//         </div>
//         <div className="flex justify-end mt-2">
//           <button className=" text-white bg-amber-600 items-center hover:bg-amber-700 px-4 py-2 rounded-full font-medium focus:outline-amber-900">
//             Add to Cart
//           </button>
//         </div>
//       </div>
//     </>
//   );
// }

// export default ProductCard;
