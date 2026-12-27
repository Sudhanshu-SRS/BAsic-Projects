import { useSelector } from "react-redux"
import { Navigate, Outlet } from "react-router"




const PublicRoute = () => {
 const {user}=useSelector((MeraStore)=>MeraStore.auth)

    if(!user){
      return <Navigate to={'/'}/>
    }

  return (
    <Outlet/>
  )
}

export default PublicRoute
