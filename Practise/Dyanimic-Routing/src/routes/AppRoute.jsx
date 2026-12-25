import { createBrowserRouter, RouterProvider } from "react-router"
import Home from "../pages/Home"
import About from "../pages/About"
import Cart from "../pages/Cart"
import UseNavigate from "../pages/UseNavigate"
import AppLayout from "../layout/AppLayout"

const AppRoute = () => {


 let router=createBrowserRouter([
  {
    path:'/',
    element:<AppLayout/>,
    children:[
      {path:"",
        element:<Home/>
      },
{
    path:"about",
    element:<About/>
  },
  {
    path:"cart",
    element:<Cart/>
  },
  {
    path:"navigate",
    element:<UseNavigate/>
  }
    ]
  },



 ])




  return <RouterProvider router={router} />
}

export default AppRoute
