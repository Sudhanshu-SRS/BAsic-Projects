import { createBrowserRouter, Navigate, RouterProvider } from "react-router";

import AuthLayout from "../layout/AuthLayout";
import Login from "../pages/Login";
import Register from "../pages/Register";
import MainLayout from "../layout/MainLayout";
import Home from "../pages/Home";
import ProctedRoute from "./Protected/ProctedRoute";
import PublicRoute from "./Protected/PublicRoute";
import { useDispatch } from "react-redux";
import { addUser } from "../feature/authSlice";
import { useEffect } from "react";






const AppRoutes = () => {
  let dispatch=useDispatch()
const hydrateRedux=()=>{
  let logginuser=JSON.parse(localStorage.getItem("LoginU"))
  if(!logginuser){

    alert("Unauthrize User")
    return
  }
 return dispatch(addUser(logginuser))

}

useEffect(()=>{
  hydrateRedux()
},[])





  let Router = createBrowserRouter([
    {
      path: "/",
      element: <ProctedRoute />,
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
              path: "register",
              element: <Register />,
            },
          ],
        },
      ],
    },
    {
      path: "/main",
      element: <PublicRoute />,
      children: [
        {
          path: "",
          element: <MainLayout/>,
          children:[
            {
              path:"",
              element:<Home/>
            }
          ]
        },
      ],
    },
  ]);

  return <RouterProvider router={Router} />;
};

export default AppRoutes;
