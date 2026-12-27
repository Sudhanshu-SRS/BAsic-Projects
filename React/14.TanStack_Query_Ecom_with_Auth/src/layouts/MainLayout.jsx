import { Outlet } from "react-router";
import Navbar from "../components/Navbar";

const MainLayout = () => {
  return (
    <div className="p-2 bg-black h-screen text-white">
      <Navbar/>
    <div>
      <Outlet />
    </div>
    </div>
  );
};

export default MainLayout;
