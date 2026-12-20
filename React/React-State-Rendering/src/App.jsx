import React, { useState } from "react";
import ProductCard from "./ProductCard";

const App = () => {
  
const [products, setProducts] = useState([
  {
    id: 1,
    name: "Wireless Headphones",
    disc: "Premium wireless headphones with deep bass.",
    price: 2499,
    url: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500",
  },
  {
    id: 2,
    name: "Smart Watch",
    disc: "Smartwatch with fitness and heart rate tracking.",
    price: 3999,
    url: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500",
  },
  {
    id: 3,
    name: "Running Shoes",
    disc: "Lightweight comfortable shoes for running.",
    price: 1899,
    url: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500",
  },
  {
    id: 4,
    name: "Digital Camera",
    disc: "Professional digital camera for photography.",
    price: 25999,
    url: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=500",
  },
  {
    id: 5,
    name: "Laptop",
    disc: "High-performance laptop for work and gaming.",
    price: 54999,
    url: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=500",
  },
  {
    id: 6,
    name: "Gaming Keyboard",
    disc: "RGB mechanical keyboard for gaming.",
    price: 2999,
    url: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=500",
  },
  {
    id: 7,
    name: "Gaming Mouse",
    disc: "Ergonomic mouse with adjustable DPI.",
    price: 1299,
    url: "https://images.unsplash.com/photo-1527814050087-3793815479db?w=500",
  },
  {
    id: 8,
    name: "Bluetooth Speaker",
    disc: "Portable speaker with powerful sound.",
    price: 1999,
    url: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=500",
  },
  {
    id: 9,
    name: "Sunglasses",
    disc: "Stylish UV-protection sunglasses.",
    price: 999,
    url: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=500",
  },
  {
    id: 10,
    name: "Backpack",
    disc: "Durable backpack for college and travel.",
    price: 1499,
    url: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500",
  },
  {
    id: 11,
    name: "Smartphone",
    disc: "Modern smartphone with advanced camera.",
    price: 19999,
    url: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=500",
  },
  {
    id: 12,
    name: "Tablet",
    disc: "Lightweight tablet for entertainment and study.",
    price: 15999,
    url: "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=500",
  },
  {
    id: 13,
    name: "Coffee Mug",
    disc: "Minimal ceramic coffee mug for everyday use.",
    price: 399,
    url: "https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?w=500",
  },
  {
    id: 14,
    name: "Wrist Watch",
    disc: "Classic wristwatch with elegant design.",
    price: 3499,
    url: "https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=500",
  },
  {
    id: 15,
    name: "Leather Wallet",
    disc: "Premium wallet with multiple card slots.",
    price: 799,
    url: "https://images.unsplash.com/photo-1627123424574-724758594e93?w=500",
  },
  {
    id: 16,
    name: "Desk Lamp",
    disc: "Modern LED desk lamp for your workspace.",
    price: 1199,
    url: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=500",
  },
  {
    id: 17,
    name: "Perfume",
    disc: "Long-lasting fragrance for daily use.",
    price: 1799,
    url: "https://images.unsplash.com/photo-1541643600914-78b084683601?w=500",
  },
  {
    id: 18,
    name: "Sofa",
    disc: "Comfortable modern sofa for your living room.",
    price: 24999,
    url: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=500",
  },
  {
    id: 19,
    name: "Office Chair",
    disc: "Ergonomic office chair for comfortable working.",
    price: 8999,
    url: "https://images.unsplash.com/photo-1505843490538-5133c6c7d0e1?w=500",
  },
  {
    id: 20,
    name: "Water Bottle",
    disc: "Reusable stainless steel water bottle.",
    price: 599,
    url: "https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=500",
  },
]);


  let del = (id) => {
     const prd=products.filter((product)=>product.id!==id)
    setProducts(prd)
  };
  return (
    <div>
      <h1 className="bg-amber-500 p-2 font-semibold">My Products</h1>
      <div className="flex p-4 flex-wrap gap-2">
        {products.map((elm) => {
          return <ProductCard product={elm} dele={del} key={elm.id} />;
        })}
      </div>
    </div>
  );
};

export default App;
