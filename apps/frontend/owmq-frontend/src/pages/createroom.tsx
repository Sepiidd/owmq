import { createLobby } from "../utils/game/room"
import type { lobby } from "../types/game/lobby"
import { useNavigate, type NavigateFunction } from "react-router"

interface handleCreateArgs{
    e: React.SubmitEvent<HTMLFormElement>
    navigate: NavigateFunction
}

async function handleCreate({e, navigate}: handleCreateArgs){
    e.preventDefault()
    const form = e.target
    const formData = new FormData(form)

    const roomName = formData.get("roomName") as string
    const roomPassword = formData.get("roomPassword") as string

    console.log("in handlecreate:", roomName, roomPassword)

    const createSuccess: lobby | null = await createLobby({roomName: roomName, password: roomPassword})
    console.log("createsuccess", createSuccess)
    if(createSuccess !== null){
        console.log("create success not null, navigating..")
        navigate(`/lobby/${String(createSuccess.code)}`)
    }

}

function CreateRoom(){
    const navigate = useNavigate()

    return (
        <div>
            create room page things here
            <form onSubmit={(e) => {handleCreate({e, navigate})}}>
                <div>
                    <input name="roomName" placeholder="Room Name"/>
                </div>
                <div>
                    <input name="roomPassword" type="password" placeholder="Room Password"/>
                </div>
                <div>
                    <button 
                    type="submit"
                    className="hover:cursor-pointer"
                    >Create Room</button>
                </div>
            </form>
        </div>
    )   
}

export default CreateRoom 