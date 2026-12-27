import { axiosInstance } from "../config/axiosInstance";

export const productApi = async () => {
  try {
    let res = await axiosInstance.get("/products");
    console.log(res);
    return res.data.products;
  } catch (error) {
    console.log("Product Api ->", error);
  }
};
