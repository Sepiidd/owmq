import { Navigate, Outlet } from "react-router"
import { useAuth } from "../contexts/authContext"

function ForceAuth(){
    const {user} = useAuth()

    console.log("forceauth | user from useAuth:", user)

    if(user === undefined){
        return(
            <div>Loading...</div>
        )
    }
    if(user === null){
        return(
            <Navigate to="/" replace/>
        )
    }

    return (
        <Outlet />
    )
}

export default ForceAuth