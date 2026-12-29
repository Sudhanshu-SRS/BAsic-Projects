import { useSelector } from "react-redux";
import { Navigate, Outlet } from "react-router";

function MainProtected() {
  const { user } = useSelector((store) => store.auth);
  if (!user) {
    return <Navigate to={"/"} />;
  }

  return (
    <div>
      <Outlet />
    </div>
  );
}

export default MainProtected;
