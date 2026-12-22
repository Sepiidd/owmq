import { House, Play, Search, Trophy } from "lucide-react"
import { useAuth } from "../../contexts/authContext"
import { useNavigate } from "react-router"

function UserName(prop: {name: string}){
    const name = prop.name
    const nav = useNavigate()

    return (
        <div>
            <button 
                onClick={() => {nav(`/users/${name}`, {replace: true})}}
                className="hover:cursor-pointer"
            >
                {name}
            </button>
        </div>
    )
}

function Navbar(){
    const { user } = useAuth()
    const nav = useNavigate()
    return(
        <div className="bg-accent-default w-full h-10 sticky z-20 top-0 flex items-center justify-center hover:h-16 transition-all duration-200 ease-in-out">
            <div className="flex-1 flex">
                
                <div>
                    <button
                    onClick={() => {nav(`/home`, {replace: true})}}
                    className="hover:cursor-pointer"
                    >
                        <House />
                    </button>
                </div>
                <div>
                    <button
                    >
                        <Play />
                    </button>
                </div>
                <div>
                    <button
                    onClick={() => {nav(`/discover`, {replace: true})}}
                    className="hover:cursor-pointer"
                    >
                        <Search />
                    </button>
                </div>
                <div>
                    <button
                    onClick={() => {nav(`/leaderboards`, {replace: true})}}
                    className="hover:cursor-pointer"
                    >
                        <Trophy/>
                    </button>
                </div>

            </div>
            
            {user && <UserName name={user.username} />}
        </div>
    )
}

export default Navbar