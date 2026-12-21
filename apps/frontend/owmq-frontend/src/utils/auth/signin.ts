import type { signInDto } from "../../types/signup/signinDto";
import type User from "../../types/user";
import type { Dispatch, SetStateAction } from "react";
import { doSignOut } from "./signout";

export async function doSignIn(signInInfo: signInDto, user: User | undefined | null, setUser: Dispatch<SetStateAction<User | undefined | null>>){
    const errorMessage = "We couldn't match your signin credentials. Please try again."

    const result = await fetch("/api/authentication/signin", {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json'
        },
        body: JSON.stringify(signInInfo)
    });

    const body = await result.json()
    const success = body.success
    const username = body.username

    if(!success){
        return({
            success: false,
            errorMessage: errorMessage
        })
    }

    const loginResult = body.result
    if(!loginResult.succeeded){
        return({
            success: false,
            errorMessage: errorMessage
        })
    }

    //successful login from here onwards
    //TODO: use AuthContext in caller component to pass setAuth()


    if(user){
        //TODO: logout of current user
        doSignOut(user, setUser)
    }

    const newUser : User = {
        username: username
    }

    //TODO: set current user via setUser
    setUser(newUser)

    console.log("successful login, setting new user:", newUser)

    return({
        success: true,
        errorMessage: ""
    })
}
