import { createBrowserRouter, RouterProvider } from "react-router";
import PublicProtected from "./protected/PublicProtected";
import AuthLayout from "../layout/AuthLayout";
import LoginPage from "../features/auth/ui/LoginPage";
import RegisterPage from "../features/auth/ui/RegisterPage";
import MainProtected from "./protected/MainProtected";
import MainLayout from "./../layout/MainLayout";
import HomePage from "../shared/ui/HomePage";
import ShopPage from "./../features/shop/ui/ShopPage";
import CartPage from "../features/cart/ui/CartPage";
import Aboutpage from "../features/about/ui/Aboutpage";
import { useEffect } from "react";
import { hydrateUser } from "../features/auth/api/authApi";
import { useDispatch } from "react-redux";
import { addUser } from "../features/auth/states/authSlice";

const AppRoutes = () => {

  let dispatch=useDispatch()
  useEffect(()=>{
    (async()=>{
      try {
        const res=await hydrateUser()
        dispatch(addUser(res))
      } catch (error) {
        console.log("Error In Hydrating User",error);
      }
    })()
  },[])

  let router = createBrowserRouter([
    {
      path: "/",
      element: <PublicProtected />,
      children: [
        {
          path: "",
          element: <AuthLayout />,
          children: [
            {
              path: "",
              element: <LoginPage />,
            },
            {
              path: "/register",
              element: <RegisterPage />,
            },
          ],
        },
      ],
    },

    {
      path: "/main",
      element: <MainProtected />,
      children: [
        {
          path: "",
          element: <MainLayout />,
          children: [
            {
              path: "",
              element: <HomePage />,
            },
            { path: "shop", element: <ShopPage /> },
            {
              path: "cart",
              element: <CartPage />,
            },
            {
              path: "about",
              element: <Aboutpage />,
            },
          ],
        },
      ],
    },
  ]);

  return <RouterProvider router={router} />;
};

export default AppRoutes;
