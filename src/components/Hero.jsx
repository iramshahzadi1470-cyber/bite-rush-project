import React from "react";
import { IoLeaf } from "react-icons/io5";
import { MdDeliveryDining, MdOutlinePayment } from "react-icons/md";
import { IoIosSearch } from "react-icons/io";
import { Link } from "react-router-dom";

function Hero() {
  return (
    <section className="bg-amber-50 overflow-hidden">
      {/* Hero Content */}
      <div className="flex flex-col lg:flex-row items-center">
        {/* Left Content */}
        <div className="w-full lg:w-1/2 px-5 sm:px-8 lg:pl-20 lg:pr-8 py-10 lg:py-16">
          <div className="text-amber-700 mt-2 mb-5">
            <p className="text-base sm:text-xl md:text-2xl tracking-wide">
              Good Food <span className="mx-2 sm:mx-4">•</span> Fast Delivery
            </p>
          </div>

          <h1 className="title-font text-3xl sm:text-4xl lg:text-6xl font-semibold leading-tight">
            Delicious Food
          </h1>

          <h1 className="title-font text-3xl sm:text-4xl lg:text-6xl font-semibold leading-tight">
            Delivered To Your Door
          </h1>

          <p className="text-sm sm:text-base lg:text-lg text-gray-700 leading-7 mt-3">
            Fresh Ingredient, Amazing Taste and Quick Delivery
          </p>

          <p className="text-sm sm:text-base lg:text-lg text-gray-700 leading-7">
            Your Favourite meals, just a click away!!
          </p>

          {/* Search Bar */}
          <Link
            to="/Search"
            className="flex items-center justify-between border border-amber-600 rounded-full bg-white px-4 py-3 w-full max-w-md mt-6 focus-within:ring-2 focus-within:ring-amber-200"
          >
            <input
              type="text"
              placeholder="Search Your Favourite Item Here..."
              className="w-full min-w-0 outline-none text-sm sm:text-base text-gray-700 placeholder:text-gray-400"
            />

            <IoIosSearch className="text-amber-600 text-2xl shrink-0" />
          </Link>

          {/* Explore Menu Button */}
          <Link
            to="/Menu"
            className="inline-flex mt-6 text-center text-white py-3 px-8 bg-amber-600 hover:bg-amber-700 rounded-full text-base sm:text-lg"
          >
            Explore Menu
          </Link>
        </div>

        {/* Right Image */}
        <div className="w-full lg:w-1/2 px-4 lg:px-0">
          <img
            className="w-full h[260px] sm:h[350px] lg:h[500px] object-cover object-center rounded-2xl lg:rounded-l-2xl lg:rounded-r-none lg:mt-10"
            src="/MAIN.jpeg"
            alt="BiteRush Food"
          />
        </div>
      </div>

      {/* Features Section */}
      <div className="grid grid-cols-3 gap-2 sm:gap-6 lg:gap-20 px-3 sm:px-8 py-8 mt-4">
        <div className="flex flex-col items-center text-center">
          <IoLeaf className="text-2xl sm:text-3xl" />
          <div className="text-xs sm:text-base mt-2 max-w-32">
            Fresh & Quality Ingredients
          </div>
        </div>

        <div className="flex flex-col items-center text-center">
          <MdDeliveryDining className="text-2xl sm:text-3xl" />
          <div className="text-xs sm:text-base mt-2 max-w-32">
            Fast & Reliable Delivery
          </div>
        </div>

        <div className="flex flex-col items-center text-center">
          <MdOutlinePayment className="text-2xl sm:text-3xl" />
          <div className="text-xs sm:text-base mt-2 max-w-32">
            Easy & Secure Payment
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;

// import React from "react";
// import { IoLeaf } from "react-icons/io5";
// import { MdDeliveryDining } from "react-icons/md";
// import { MdOutlinePayment } from "react-icons/md";
// import { IoIosSearch } from "react-icons/io";
// import { Link } from "react-router-dom";
// function Hero() {
//   return (
//     <>
//       <section className="bg-amber-50  ">
//         <div className="flex  ">
//           <div className="ml-20 px-2 py-2 ">
//             <div className="text-amber-700 mt-4 p-4">
//               <p className="text-amber-700 text-xl md:text-2xl mb-5 tracking-wide">
//                 Good Food <span className="mx-4">•</span> Fast Delivery
//               </p>
//             </div>

//             <h1 className=" title-font text-6xl font-semibold leading-tight  ">
//               Delicious Food
//             </h1>
//             <h1 className=" title-font text-6xl font-semibold leading-tight  ">
//               Delivered To Your Door
//             </h1>

//             <p className="text-lg text-gray-700 leading-8">
//               Fresh Ingradient, Amazing Taste and Quick Delivery
//             </p>
//             <p className="text-lg text-gray-700 leading-8">
//               Your Favourite meals, just a click away!!
//             </p>
//             <br />
//             <Link
//               to="/Search"
//               className="flex items-center justify-between border border-amber-600 rounded-full bg-white px-5 py-3 w w-120 focus-within:ring-2 focus-within:ring-amber-200"
//             >
//               <input
//                 type="text"
//                 placeholder="Search Your Favourite Item Here..."
//                 className="w-full outline-none text-gray-700 placeholder:text-gray-400"
//               />

//               <IoIosSearch className="text-amber-600 text-2xl cursor-pointer" />
//             </Link>
//             <Link
//               to="/Menu"
//               class="inline-flex mt-5 text-center ml-20 text-white border-0 py-3 px-8 focus:outline-none bg-amber-600 hover:bg-amber-700 rounded-full text-lg"
//             >
//               Explore Menu
//             </Link>
//           </div>

//           <div className="lg:w-1/2 md:w-1/2 w-full">
//             <img
//               className="w-full h-500px object-cover object-center rounded-2xl mt-15"
//               src="/MAIN.jpeg"
//               alt="BiteRush Food"
//             />
//           </div>
//         </div>

//         <div className="flex justify-center gap-20 mt-4">
//           <div className="flex flex-col items-center">
//             <IoLeaf className="text-3xl" />
//             <div className="w-28">Fresh & Quality Ingredients</div>
//           </div>

//           <div className="flex flex-col items-center  ">
//             <MdDeliveryDining className="text-3xl" />
//             <div className="w-28">Fast & Reliable Delivery </div>
//           </div>

//           <div className="flex flex-col items-center  ">
//             <MdOutlinePayment className="text-3xl" />
//             <div className="w-28">Easy & Secure Payment</div>
//           </div>
//         </div>
//       </section>
//     </>
//   );
// }

// export default Hero;
