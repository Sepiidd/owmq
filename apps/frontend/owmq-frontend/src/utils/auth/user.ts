import type User from "../../types/user";

export async function getUserPublic(username: string): Promise<User | null>{
    const result = await fetch(`/api/authentication/user/${username}`)
    console.log("result is", result)
    if(!result.ok){
        console.log("getUserPublic | got response status:", result.status)
        return null 
    }

    const body = await result.json()
    console.log("getUserPublic | got response body:", body)
    return {username: body.username}
}