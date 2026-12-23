import { useState } from "react";
import { createContext } from "react";

export const MyShop = createContext();

export const ContextProvider = ({ children }) => {
  const [toggle, setToggle] = useState(false);
  const [cartItem, setCartItem] = useState([]);
  // const [inCart,setInCart]=useState(false)


  const incerementQuantity = (id) => {
    setCartItem((prev) =>
      prev.map((elem) =>
        elem.id === id ? { ...elem, quantity: elem.quantity + 1 } : elem,
      ),
    );
  };

  const decerementQuantity = (id) => {
    setCartItem((prev) =>
      prev.map((elem) =>
        elem.id === id ? { ...elem, quantity: elem.quantity - 1 } : elem,
      ).filter((elem) => elem.quantity > 0)
    );
  };
  return (
    <MyShop.Provider
      value={{
        toggle,
        setToggle,
        cartItem,
        setCartItem,
        incerementQuantity,
        decerementQuantity,
      
      }}
    >
      {children}
    </MyShop.Provider>
  );
};
