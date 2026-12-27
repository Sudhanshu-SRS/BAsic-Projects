import { useQuery } from "@tanstack/react-query";
import { axiosInstance } from "../config/axiosInstance";
import  {productApi} from "../api/productApi"
const ProductPage = () => {

  const {isPending,data,error}=useQuery({
    queryKey:["products"],
    queryFn: productApi,

  })
  console.log(data);

  return <div>product </div>;
};

export default ProductPage;
