import { createBrowserRouter, RouterProvider } from "react-router";
import PublicProtected from "./protected/PublicProtected";
import AuthLayout from "../layout/AuthLayout";
import LoginPage from "../features/auth/ui/LoginPage";
import RegisterPage from "../features/auth/ui/RegisterPage";
import MainProtected from "./protected/MainProtected";
import MainLayout from "./../layout/MainLayout";
import HomePage from "../shared/ui/HomePage";

import { useEffect } from "react";
import { useDispatch } from "react-redux";

import { hydrateUserAction } from "../features/auth/states/authAction";
import OrderPage from "../features/order/ui/OrderPage";
import ShopPage from "../shared/ui/ShopPage";
import AboutPage from "../shared/ui/AboutPage";
import CartPage from "./../features/cart/ui/CartPage";

const AppRoutes = () => {
  let dispatch = useDispatch();
  // useEffect(()=>{
  //   (async()=>{
  //     try {
  //       const res=await hydrateUser()
  //       dispatch(addUser(res))
  //     } catch (error) {
  //       console.log("Error In Hydrating User",error);
  //     }
  //   })()
  // },[])

  useEffect(() => {
    dispatch(hydrateUserAction());
  }, []);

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
              path: "about",
              element: <AboutPage />,
            },
            {
              path: "cart",
              element: <CartPage />,
            },
            {
              path: "order",
              element: <OrderPage />,
            },
          ],
        },
      ],
    },
  ]);

  return <RouterProvider router={router} />;
};

export default AppRoutes;
