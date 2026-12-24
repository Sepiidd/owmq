import { useParams } from "react-router";
import { useEffect } from "react";
import { getLobby } from "../utils/game/room";
import { useState } from "react";
import type { lobby } from "../types/game/lobby";

function Lobby(){
    const { id } = useParams<{id: string}>();
    const [roomInfo, setRoomInfo] = useState<lobby | null>(null);

    useEffect(() => {
        const func = async () => {
            const info: lobby | null = await getLobby(Number(id));
            console.log("info is:", info)
            if(info){
                setRoomInfo(info)
            }
        }
        func()
    }, [])

    return (
        <div>
            lobby with id {id} page things here. it has code {String(roomInfo?.code)} and roomname {roomInfo?.roomName}
        </div>
    )   
}

export default Lobby 