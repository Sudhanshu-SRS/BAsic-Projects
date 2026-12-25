import axios from "axios";
import { useState } from "react";
import { useEffect } from "react";
import ProductCard from "../components/ProductCard";
import { axiosInstance } from "../config/axiosInstance";

const ProductPage = () => {
  const [productData, setProductData] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const getAllProduct = async () => {
    try {
      let res = await axiosInstance.get('/products')
      setProductData(res.data);
      setIsLoading(false)
      console.log(res.data);
    } catch (error) {
      console.log("Product Api Error->", error);
    }
  };

  useEffect(() => {
    getAllProduct();
  }, []);

  if (isLoading) return <h1>Loading Products....</h1>;
  return <div className="grid grid-cols-5 gap-2">{productData.map((elm)=><ProductCard key={elm.id} product={elm} />)}</div>;
};

export default ProductPage;
