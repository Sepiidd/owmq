import { useParams } from "react-router";
import { useEffect, useState } from "react";
import { getLobby } from "../utils/game/room";
import type { lobby } from "../types/game/lobby";
import { useGame } from "../hooks/useGame";

function Lobby(){
    const { id } = useParams<{id: string}>();
    const [roomInfo, setRoomInfo] = useState<lobby | null>(null);
    
    const {game, setGame, gameConn} = useGame(Number(id))

    console.log(`Lobby.tsx | game ${game}, setGame ${setGame}, gameConn ${gameConn}`)

    useEffect(() => {
        const findLobby = async () => {
            const info: lobby | null = await getLobby(Number(id));
            if(info){
                setRoomInfo(info)
            }
        }
        findLobby()
    }, [])

    return (
        <div>
            lobby with id {id} page things here. it has code {String(roomInfo?.code)} and roomname {roomInfo?.roomName}
        </div>
    )   
}

export default Lobby 