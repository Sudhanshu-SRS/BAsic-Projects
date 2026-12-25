import { createBrowserRouter, RouterProvider } from "react-router";
import Home from "../pages/Home";
import AuthLayout from "../layout/AuthLayout";
import Login from "../pages/Login";
import Registration from "../pages/Registration";
import ProtectedRoute from "./ProtectedRoute";
import MainLayout from "../layout/MainLayout";
import PublicLayout from "../layout/PublicLayout";
import UserPage from "../pages/UserPage";
import ProductPage from "../pages/ProductPage";

const AppRoute = () => {
  let router = createBrowserRouter([
    {
      path: "/",
      element: <PublicLayout />,
      children: [
        {
          path: "",
          element: <AuthLayout />,
          children: [
            {
              path: "",
              element: <Login />,
            },
            {
              path: "registration",
              element: <Registration />,
            },
          ],
        },
      ],
    },

    {
      path: "/main",
      element: <ProtectedRoute />,
      children: [
        {
          path: "",
          element: <MainLayout />,
          children: [
            {
              path: "",
              element: <Home />,
            },
            {
              path: "user",
              element: <UserPage />,
            },
            {
              path: "product",
              element: <ProductPage />,
            },
          ],
        },
      ],
    },
  ]);

  return <RouterProvider router={router} />;
};

export default AppRoute;
