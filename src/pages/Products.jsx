import React from "react";
import Menu from "./Menu";
import ProductsMenu from "../data/products";
function Products() {
  return (
    <>
      <Menu ProductsMenu={ProductsMenu} />
    </>
  );
}

export default Products;
