import * as signalR from "@microsoft/signalr"

//TODO
export function sendGameJoin(conn: signalR.HubConnection, gameId: number){
    //send message to join a game
    console.log(conn, gameId)
    conn.invoke("JoinGame", gameId)

}

//TODO
export function sendGameLeave(){
    //send message to leave a game
}