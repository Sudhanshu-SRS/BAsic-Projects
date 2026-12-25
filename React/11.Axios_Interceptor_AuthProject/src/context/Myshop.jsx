import { createContext, useState } from "react";

export const Myshop = createContext();

export const ContextProvider = ({ children }) => {
  const [registratedUser, setRegistratedUser] = useState(
    JSON.parse(localStorage.getItem("UserR")) || [],
  );
  const [loginUser, setLoginUser] = useState(
    JSON.parse(localStorage.getItem("UserL")) || null,
  );
  console.log("Registred User->", registratedUser);
  console.log("Login USer->", loginUser);
  return (
    <Myshop.Provider
      value={{ registratedUser, setRegistratedUser, loginUser, setLoginUser }}
    >
      {children}
    </Myshop.Provider>
  );
};
