import { useContext, useEffect } from "react";
import axios from "axios";
import { MyShop } from "../context/Myshop";

const Home = () => {
  const {
    allProducts,
    setAllProducts,
    isCartOpen,
    setIsCartOpen,
    cartItem,
    setCartItem,
  } = useContext(MyShop);

  const getAllProductData = async () => {
    try {
      const res = await axios.get("https://fakestoreapi.com/products");
      setAllProducts(res.data);
    } catch (error) {
      console.log("GetAll Product Data Error ->", error);
    }
  };

  useEffect(() => {
    getAllProductData();
  }, []);

  const handelAddToCart = (product) => {
    let insideCart = cartItem.find((elm) => elm.id === product.id);
    if (insideCart) {
      alert("Product Quantity updated");

      setCartItem((prev) =>
        prev.map((elem) =>
          elem.id === product.id
            ? { ...elem, quantity: elem.quantity + 1 }
            : elem,
        ),
      );

      return;
    }

    setCartItem((perv) => [...perv, { ...product, quantity: 1 }]);
    alert("Product Added In Cart");
  };
  console.log(cartItem);

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      {/* Page Heading */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-800">Our Products</h1>
        <p className="text-gray-500 mt-2">
          Discover products for your everyday needs.
        </p>
      </div>

      {/* Product Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {allProducts.map((product) => (
          <div
            key={product.id}
            className="bg-white rounded-xl shadow-sm hover:shadow-lg transition duration-300 overflow-hidden"
          >
            {/* Product Image */}
            <div className="h-56 flex items-center justify-center p-5 bg-white">
              <img
                src={product.image}
                alt={product.title}
                className="h-full w-full object-contain"
              />
            </div>

            {/* Product Details */}
            <div className="p-5">
              <p className="text-xs uppercase tracking-wide text-blue-600 font-semibold mb-2">
                {product.category}
              </p>

              <h2 className="text-lg font-semibold text-gray-800 line-clamp-2 h-14">
                {product.title}
              </h2>

              <p className="text-sm text-gray-500 mt-3 line-clamp-3">
                {product.description}
              </p>

              {/* Price and Rating */}
              <div className="flex items-center justify-between mt-5">
                <h3 className="text-xl font-bold text-gray-900">
                  ${product.price}
                </h3>

                <div className="text-right">
                  <p className="text-yellow-500 font-semibold">
                    ★ {product.rating.rate}
                  </p>
                  <p className="text-xs text-gray-400">
                    {product.rating.count} reviews
                  </p>
                </div>
              </div>

              {/* Add to Cart */}
              <button
                onClick={() => {
                  handelAddToCart(product);
                }}
                className="w-full bg-gray-900 text-white py-3 rounded-lg mt-5 hover:bg-blue-600 transition"
              >
                Add to Cart
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Home;
