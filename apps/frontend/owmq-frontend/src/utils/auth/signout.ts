import type User from "../../types/user";
import type { Dispatch, SetStateAction } from "react";
import { router } from "../../router"

export async function doSignOut(user: User | undefined | null, setUser: Dispatch<SetStateAction<User | undefined | null>>){
    if(!user){
        return
    }
    
    fetch("/api/logout", {
        method: "POST",
        credentials: "include"
    })

    setUser(undefined)
    router.navigate("/", { replace: true})
}