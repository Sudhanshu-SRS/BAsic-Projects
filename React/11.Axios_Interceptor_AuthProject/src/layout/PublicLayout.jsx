import { useContext } from 'react';
import { Navigate, Outlet } from 'react-router';
import { Myshop } from '../context/Myshop';
const PublicLayout = () => {

  let {loginUser}=useContext(Myshop)

  if(loginUser) {
   return <Navigate to={"/main"}/>
  }

  return (
    <Outlet/>
  )
}

export default PublicLayout
