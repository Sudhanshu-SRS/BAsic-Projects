import { useContext } from "react";
import ProductCart from "../components/ProductCart";
import { MyShop } from "../context/MyShop";

const CartScreen = () => {
  const { cartItem } = useContext(MyShop);

  // Calculate total price of all cart items
  const grandTotal = cartItem.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  return (
    <div className="p-4 ">

      <h1 className="text-2xl font-bold mb-4">My Cart</h1>

      <div className="flex flex-col gap-3">
        {cartItem.map((elm) => (
          <ProductCart key={elm.id} product={elm} />
        ))}
      </div>

      {/* Grand Total */}
      <div className="mt-6 p-5 border rounded-xl shadow bg-white">
        <h2 className="text-xl font-bold">Order Summary</h2>

        <p className="mt-2">
          Total Items: {cartItem.reduce((sum, item) => sum + item.quantity, 0)}
        </p>

        <p className="text-2xl font-bold text-green-600 mt-3">
          Grand Total: ₹{grandTotal.toFixed(2)}
        </p>
      </div>

    </div>
  );
};

export default CartScreen;