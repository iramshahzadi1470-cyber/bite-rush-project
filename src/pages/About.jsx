import React from "react";

function About() {
  return (
    <>
      <section class="text-black body-font">
        {/* <h1 className="title-font sm:text-4xl text-3xl  font-medium text-gray-900 text-center hover:text-amber-600">
          About Us
        </h1> */}
        <div class="container mx-auto flex px-5 py-24 md:flex-row flex-col items-center">
          <div class="lg:max-w-lg lg:w-full md:w-1/2 w-5/6 mb-10 md:mb-0">
            <img
              class="object-cover object-center rounded"
              alt="ABOUT US"
              src="about.jpeg"
            />
          </div>
          <div class="lg:grow md:w-1/2 lg:pl-24 md:pl-16 flex flex-col md:items-start md:text-left items-center text-center">
            <h1 class="title-font sm:text-4xl text-3xl mb-4 font-medium text-gray-900">
              Our Story
              <br class="hidden lg:inline-block" />
              Good Food, Happy Mood!
            </h1>
            <p class=" leading-relaxed">
              At BiteRush, we believe that great food brings people together.
              Our journey started with a simple idea — to serve delicious, fresh
              and high-quality meals with fast and reliable delivery.
              <br />
              From juicy burgers to cheesy pizzas, tasty wraps and refreshing
              drinks, we prepare every meal with love and the finest
              ingredients.
            </p>
            <div class="flex justify-center">
              <button class="inline-flex text-white bg-black border-0 py-2 px-6 mt-6 focus:outline-none hover:bg-amber-600 rounded text-lg">
                Explore Full Menu
              </button>
            </div>
          </div>
        </div>
      </section>
      <div className="w-full bg-amber-100 body-font ">
        <h1 className="title-font text-3xl mb-4 font-medium text-gray-900 text-center">
          Why Choose BiteRush?
        </h1>
        <h2 className="text-center">Because you deserve the best!</h2>
        <div>
          <ul className=" flex gap-25  justify-center ">
            <li>Premium Quality </li>
            <li>Affordable Prices</li>
            <li>Unforgettable Taste</li>
          </ul>
        </div>
      </div>
    </>
  );
}

export default About;
