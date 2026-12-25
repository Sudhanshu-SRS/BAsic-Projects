import { Outlet } from "react-router"
import Home from "../pages/Home"
import Navbar from "../components/Navbar"

const MainLayout = () => {
  return (
  <div className="h-screen  grid grid-cols-[1fr_7fr] ">
    <Navbar/>
    <div className="h-full p-2 overflow-auto">
      <Outlet/>
    </div>
  </div>
  )
}

export default MainLayout
