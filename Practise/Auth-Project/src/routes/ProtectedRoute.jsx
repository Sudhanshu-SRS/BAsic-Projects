import { useContext } from "react"
import { Myshop } from "../context/Myshop"
import { Navigate, Outlet } from "react-router"

const ProtectedRoute = () => {
   let {loginUser}=useContext(Myshop)

    if(!loginUser){

      return <Navigate to={"/"}/>    }



  return (

   <Outlet/>



  )
}

export default ProtectedRoute
