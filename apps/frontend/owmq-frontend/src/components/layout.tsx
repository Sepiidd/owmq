import { Outlet } from "react-router"
import Navbar from "./nav/navbar"

function Layout(){
    return(
        <div>
            <Navbar />
            <Outlet />
        </div>
    )
}

export default Layout 