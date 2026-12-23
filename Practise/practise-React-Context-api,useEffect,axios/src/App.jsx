import React, { useContext, useEffect, useState } from "react";
import Navbar from "./components/Navbar";
import ProductCard from "./components/ProductCard";

import ProductCart from "./components/ProductCart";
import { MyShop } from "./context/MyShop";
import axios from "axios";
import CartScreen from "./pages/CartScreen";
const App = () => {
  let { toggle, cartItem } = useContext(MyShop);
  const [product, setProduct] = useState(localStorage.getItem("product")||[]);
  const handelData = async () => {
    try {
      let recivedData = await axios.get("https://fakestoreapi.com/products");
      let pd=recivedData.data
      localStorage.setItem("products",JSON.stringify(pd))
      setProduct(pd);
    } catch (error) {
      console.log("Data Error->", error);
    }
  };

  console.log(product);
  useEffect(() => {
    handelData();
  }, []);

  return (
    <div>
      <div className="p-1">
        <Navbar />
      </div>
      {toggle ? (
        <CartScreen />
      ) : (
        <div className="p-2 flex gap-2 flex-wrap justify-center">
          {product.map((elem) => {
            let cartproduct = cartItem.find((val) => val.id === elem.id);
            return <ProductCard key={elem.id} product={elem}  cartproduct={cartproduct}/>;
          })}
        </div>
      )}
    </div>
  );
};

export default App;
