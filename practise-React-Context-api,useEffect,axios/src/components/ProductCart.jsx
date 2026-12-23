import { useContext } from "react";
import { MyShop } from "../context/MyShop";

const CartCard = ({ product }) => {

 let {incerementQuantity,decerementQuantity}=useContext(MyShop)
  return (
    <div className=" items-center gap-4 p-4 border rounded-xl shadow-sm bg-white">

      {/* Product Image */}
      <img
        src={product.image}
        alt={product.title}
        className="w-24 h-24 object-contain rounded-lg"
      />

      {/* Product Details */}
      <div className="flex-1">
        <h2 className="font-semibold text-lg">{product.title}</h2>

        <p className="text-gray-500 text-sm">
          {product.category}
        </p>

        <p className="text-green-600 font-bold mt-2">
          ₹{product.price}
        </p>

        {/* Quantity */}
        <div className="flex items-center gap-3 mt-3">
          <button
            onClick={() => decerementQuantity(product.id, -1)}
            className="px-3 py-1 bg-gray-200 rounded"
          >
            -
          </button>

          <span>{product.quantity}</span>

          <button
            onClick={() => incerementQuantity(product.id)}
            className="px-3 py-1 bg-gray-200 rounded"
          >
            +
          </button>
        </div>
      </div>

      {/* Remove Button */}
      <button
        onClick={() => removeFromCart(product.id)}
        className="text-red-500 font-medium"
      >
        Remove
      </button>
    </div>
  );
};

export default CartCard;