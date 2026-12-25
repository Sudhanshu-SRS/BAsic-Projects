import { Outlet } from "react-router"
import Navbar from "../components/Navbar"

const AppLayout = () => {
  return (
    <div>
      <Navbar/>
     <div className="flex p-2">
       <Outlet/>
     </div>
    </div>
  )
}

export default AppLayout
