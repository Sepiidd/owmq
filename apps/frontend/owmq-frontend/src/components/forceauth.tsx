import { Navigate, Outlet } from "react-router"
import { useAuth } from "../contexts/authContext"

function ForceAuth(){
    const {user} = useAuth()

    console.log("force auth", user)

    if(!user){
        return(
            <Navigate to="/" replace/>
        )
    }

    return (
        <Outlet />
    )
}

export default ForceAuth