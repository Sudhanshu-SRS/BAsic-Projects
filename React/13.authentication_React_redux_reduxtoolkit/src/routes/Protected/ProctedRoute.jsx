import { Navigate, Outlet, useNavigate } from "react-router";
import { useAuth } from "../../hooks/useAuth";
import { useSelector } from "react-redux";

const ProctedRoute = () => {

  const {user}=useSelector((MeraStoreKaState)=>MeraStoreKaState.auth)

  if (user) {
   return <Navigate to={"/main"}/>

  }

  return <Outlet />;
};

export default ProctedRoute;
