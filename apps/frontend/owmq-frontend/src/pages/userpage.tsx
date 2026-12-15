import { useParams } from "react-router";
import { useEffect, useState } from "react";
import { getUserPublic } from "../utils/auth/user";
import { useNavigate } from "react-router"
import type User from "../types/user";

function Userpage(){
    const [userInfo, setUserInfo] = useState<User | null>(null);
    const { username } = useParams<{username: string}>();
    const navigate = useNavigate()

    useEffect(() => {
        const func = async () => {
            const info: User | null = await getUserPublic(username!);

            console.log("info is", info)
            if(!info){
                //redirect to 404
                console.log("no found user, redirecting")
                navigate("/notfound")
            }
            setUserInfo(info)
        }
        func()
    }, [])
    
    return (
        <div>
            user page things here, user has name {userInfo?.username}
        </div>
    )   
}

export default Userpage 