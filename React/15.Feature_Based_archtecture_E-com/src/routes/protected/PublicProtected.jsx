import { useSelector } from "react-redux";
import { Navigate, Outlet } from "react-router";

const PublicProtected = () => {
  const { user } = useSelector((state) => state.auth);
  console.log("Public Route->", user);
  if (user) {
    return <Navigate to={"/main"} />;
  }

  return (
    <div>
      <Outlet />
    </div>
  );
};

export default PublicProtected;
