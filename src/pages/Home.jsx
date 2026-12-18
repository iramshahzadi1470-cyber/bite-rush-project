import React from "react";
import Hero from "../components/Hero";
import PopularItems from "./PopularItems";
import Contact from "./Contact";
import FoodCategories from "./FoodCategories";
import Footer from "../components/Footer";

function Home() {
  return (
    <>
      <Hero></Hero>
      <PopularItems></PopularItems>
      <FoodCategories></FoodCategories>
      <Contact></Contact>
      <Footer></Footer>
    </>
  );
}

export default Home;
