import React, { useContext } from "react";
import { MyShop } from "../context/MyShop";

const ProductCard = ({ product, cartproduct }) => {
  let { cartItem, setCartItem, incerementQuantity, decerementQuantity } =
    useContext(MyShop);

   




  const addToCart = () => {
    setCartItem((prev) => [...prev, { ...product, quantity: 1 }]);
    alert("Product Added In Cart");
  };
  return (
    <div className="w-64 bg-white rounded-lg shadow-md p-3 border">
      <div className="h-40 flex justify-center items-center ">
        <img
          src={product.image}
          alt={product.title}
          className="h-full w-full object-contain"
        />
      </div>

      <div className="mt-3">
        <h2 className="font-bold text-lg line-clamp-1">{product.title}</h2>

        <p className="text-sm text-gray-500">{product.category}</p>

        <p className="text-sm text-gray-600 mt-2 line-clamp-2">
          {product.description}
        </p>

        <p className="font-bold text-xl mt-3 text-green-700">
          ₹{product.price}
        </p>
        {cartproduct &&cartproduct.quantity>0? (
          <div className="flex justify-around  font-mono text-purple-800 mt-3">
           
           <span className="bg-amber-300 px-2 rounded-full" onClick={() => {decerementQuantity(cartproduct.id)}}>
              -
            </span>
            <span className="bg-amber-300 px-2 rounded-full">
              {cartproduct.quantity}
            </span>
            <span className="bg-amber-300 px-2 rounded-full" onClick={() => {incerementQuantity(cartproduct.id)}}>
              +
            </span>
          </div>
        ) :(
          <button
            onClick={() => {
              addToCart();
            }}
            className="w-full bg-indigo-600 text-white p-2 rounded mt-3 hover:bg-indigo-700"
          >
            Add to Cart
          </button>
        )}
      </div>
    </div>
  );
};

export default ProductCard;
