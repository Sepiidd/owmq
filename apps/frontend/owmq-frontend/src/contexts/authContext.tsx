import { createContext, useState } from "react"
import { useContext } from "react";
import type User from "../types/user"
import type { ReactNode } from "react";
import type { Dispatch, SetStateAction } from "react";

interface props{
    children: ReactNode
}

interface userContext{
    user: User | undefined
    setUser: Dispatch<SetStateAction<User | undefined>> 
}

const AuthContext = createContext<userContext | undefined>(undefined)

function AuthProvider(prop: props){
    const [user, setUser] = useState<User | undefined>(undefined)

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