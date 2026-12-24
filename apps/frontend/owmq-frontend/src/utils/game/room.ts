import type { createLobby, lobby } from "../../types/game/lobby"
import { router } from "../../router"

export async function createLobby(lobbyInfo: createLobby): Promise<lobby | null>{
    console.log("in create lobby")
    const result = await fetch("/api/lobby/create", {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json'
        },
        body: JSON.stringify(lobbyInfo)
    });
    console.log("create lobby result:", result)
    const body: lobby = await result.json()
    if(!body.code){
        return null
    }
    return body
}

export async function getLobby(int: Number): Promise<lobby | null>{
    const result = await fetch(`/api/lobby/${int}`);
    if(result.status==404){
        router.navigate("/notfound", { replace: true})
    }
    if(!result.ok){
        return null
    }

    console.log("result in get lobby is:", result)
    const body: lobby = await result.json()
    return body
}