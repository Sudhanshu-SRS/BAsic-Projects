
import { useContext } from "react";
import { MyShop } from "../context/Myshop";

const Cart = () => {
  const { cartItem } = useContext(MyShop);

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <h1 className="text-3xl font-bold mb-6">My Cart</h1>

      {cartItem.length === 0 ? (
        <div className="text-center py-20 bg-white rounded-xl shadow">
          <h2 className="text-xl font-semibold text-gray-600">
            Your cart is empty
          </h2>
          <p className="text-gray-400 mt-2">
            Add some products to see them here.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

          {/* Cart Products */}
          <div className="lg:col-span-2 space-y-4">
            {cartItem.map((product) => (
              <div
                key={product.id}
                className="bg-white rounded-xl shadow p-4 flex flex-col sm:flex-row gap-5"
              >
                <img
                  src={product.image}
                  alt={product.title}
                  className="w-full sm:w-32 h-32 object-contain"
                />

                <div className="flex-1">
                  <h2 className="font-semibold text-lg">
                    {product.title}
                  </h2>

                  <p className="text-gray-500 text-sm mt-2 line-clamp-2">
                    {product.description}
                  </p>

                  <p className="text-gray-600 mt-3">
                    Category: {product.category}
                  </p>

                  <div className="flex justify-between items-center mt-4">
                    <p className="text-xl font-bold text-green-600">
                      ₹{product.price}
                    </p>

                    <p className="text-gray-600">
                      Quantity: {product.quantity}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Order Summary - Display Only */}
          <div className="bg-white rounded-xl shadow p-5 h-fit">
            <h2 className="text-xl font-bold mb-5">Order Summary</h2>

            <div className="flex justify-between mb-3">
              <span className="text-gray-600">Total Products</span>
              <span>{cartItem.length}</span>
            </div>

            <div className="flex justify-between mb-3">
              <span className="text-gray-600">Total Quantity</span>
              <span>
                {cartItem.reduce(
                  (total, product) => total + product.quantity,
                  0
                )}
              </span>
            </div>

            <div className="border-t pt-4 mt-4 flex justify-between">
              <span className="font-bold">Total Amount</span>
              <span className="font-bold text-green-600">
                ₹
                {cartItem.reduce(
                  (total, product) =>
                    total + product.price * product.quantity,
                  0
                ).toFixed(2)}
              </span>
            </div>
          </div>

        </div>
      )}
    </div>
  );
};

export default Cart;
