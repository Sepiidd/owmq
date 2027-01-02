import * as signalR from "@microsoft/signalr"

//TODO
export async function sendGameJoin(conn: signalR.HubConnection, gameId: number){
    //send message to join a game
    const result = await conn.invoke("JoinGame", gameId)
    console.log("sendGameJoin | result:", result)
}

//TODO
export function sendGameLeave(){
    //send message to leave a game
}