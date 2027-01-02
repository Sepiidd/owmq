import { useEffect, useRef, useState } from "react"
import * as signalR from "@microsoft/signalr";
import type { Game } from "../types/game/game"
import { sendGameJoin } from "../utils/signalr/game/send";
import { onLobbySync, onUserLeft} from "../utils/signalr/game/reception";

export function useGame(gameId: number){
    const [game, setGame] = useState<Game | null | undefined>(undefined) //we want re-renders to occur when game state updates
    const gameConn = useRef<signalR.HubConnection | null>(null); //persist between re-renders, but do not trigger re-render if updated

    useEffect(() => {
        const startJoin = async () => {
            console.log("starting connection to /hubs/game...")
            await conn.start()
            sendGameJoin(conn, gameId)
        }  

        //connect to hub 
        const conn = new signalR.HubConnectionBuilder()
            .withUrl("/hubs/game")
            .withAutomaticReconnect()
            .configureLogging(signalR.LogLevel.Information)
            .build()
        gameConn.current = conn

        const joined = startJoin()

        //TODO: describe signalR connection's message handlers
        conn.on("LobbySync", () => {onLobbySync()})
        conn.on("UserLeft", (username: string, gameId: number) => {onUserLeft(username, gameId)})

        return () => {
            joined.then(() => { //ensures that startJoin() had finished running first
                conn.stop()
            })            
        }
    }, [])

    return {game, setGame, gameConn}
}