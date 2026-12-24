import { createContext, useEffect, useState } from "react"
import { useContext } from "react";
import type User from "../types/user"
import type { ReactNode } from "react";
import type { Dispatch, SetStateAction } from "react";

interface props{
    children: ReactNode
}

interface userContext{
    user: User | undefined | null
    setUser: Dispatch<SetStateAction<User | undefined | null>> 
}

const AuthContext = createContext<userContext | undefined | null>(undefined)

function AuthProvider(prop: props){
    const [user, setUser] = useState<User | undefined | null>(undefined)

    useEffect(() => {
        const checkUser = async () => {
            const response = await fetch("/api/authentication/me")
            console.log("authProvider | /api/authentication/me response:", response)
            if(response.ok){
                const meUser: User = await response.json()
                setUser(meUser)
            }
            else{
                setUser(null)
            }
        }
        checkUser()
    }, [])

    return(
        <AuthContext value={{user: user, setUser: setUser}}>
            {prop.children}
        </AuthContext>
    )
}

export function useAuth(){
    const auth = useContext(AuthContext)
    if(!auth){
        throw new Error("No AuthProvider found in parent component chain")
    }
    return auth
}

export default AuthProvider