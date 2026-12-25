import { createBrowserRouter, RouterProvider } from "react-router";
import Home from "../pages/Home";
import AuthLayout from "../layout/AuthLayout";
import Login from "../pages/Login";
import Registration from "../pages/Registration";
import ProtectedRoute from "./ProtectedRoute";
import MainLayout from "../layout/MainLayout";

const AppRoute = () => {
  let router = createBrowserRouter([
    {
      path: "/",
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

    {
      path: "/main",
      element: <ProtectedRoute />,
      children: [{ path: "", element: <MainLayout /> }],
    },
  ]);

  return <RouterProvider router={router} />;
};

export default AppRoute;
