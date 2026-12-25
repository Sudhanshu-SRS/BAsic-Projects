

const ProductCard = () => {

  return (
    <div className="bg-white rounded-xl shadow-md p-4 hover:shadow-xl transition duration-300 ">
      {/* Product Image */}
      <div className="h-52 w-42 flex items-center justify-center mb-4">
        <img
          src={product.image}
          alt={product.title}
          className="h-full w-full object-contain"
        />
      </div>

      {/* Product Details */}
      <p className="text-sm text-gray-500 capitalize mb-2">
        {product.category}
      </p>

      <h2 className="font-semibold text-gray-800 line-clamp-2 h-12">
        {product.title.slice(0, 20)}
      </h2>

      <div className="flex gap-2 justify-between items-center mt-2">
        <span className="text-xl font-bold text-green-600">
          ${product.price}
        </span>

        <button
          className="bg-black text-white px-4 py-2 rounded-lg hover:bg-gray-700"
          onClick={() => {
            handelCart(product.id);
          }}
        >
          Add to Cart
        </button>
      </div>

      {/* Rating */}
      <p className="text-sm text-yellow-600 mt-3">
        ⭐ {product.rating.rate} ({product.rating.count} reviews)
      </p>
    </div>
  );
};

export default ProductCard;
