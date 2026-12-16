import { Outlet } from "react-router"
import Navbar from "./navbar"

function Layout(){
    return(
        <div>
            <Navbar />
            <Outlet />
        </div>
    )
}

export default Layout 