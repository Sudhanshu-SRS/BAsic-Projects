import { createContext, useState } from "react";

export const MyShop = createContext();

export const ContextProvider = ({ children }) => {
  const [allProducts, setAllProducts] = useState([]);
  const [isCartOpen,setIsCartOpen]=useState(false)

  const [cartItem,setCartItem]=useState([])




  return (
    <MyShop.Provider value={{ allProducts, setAllProducts,isCartOpen,setIsCartOpen,cartItem,setCartItem }}>
      {children}
    </MyShop.Provider>
  );
};
