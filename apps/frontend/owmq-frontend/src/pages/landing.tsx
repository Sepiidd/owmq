import { useState } from "react"
import SignUp from "../components/signup/signup"
import SignIn from "../components/signin/signin"
import { imageMappingReverse } from "../utils/game-sample/answer-key"
import ImageBlurred from "../components/landing/image-blurred"
import type { Dispatch, SetStateAction } from "react"
import GameSample from "../components/landing/game-sample"
import { useAuth } from "../contexts/authContext"
import { Navigate } from "react-router"

function selectRandomMap(){
    const optionKeys = Object.keys(imageMappingReverse)
    const select = Math.floor(Math.random() * (optionKeys.length)) //range is [0, optionKeys.length)
    return optionKeys[select]
}

function changeMap(currentMap: string){
    const lst = Object.keys(imageMappingReverse)
    const optionKeys = lst.filter((key) => {return key !== currentMap})
    const select = Math.floor(Math.random() * (optionKeys.length)) //range is [0, optionKeys.length)
    return optionKeys[select]
}

function handleMapChange(setMap: Dispatch<SetStateAction<string>>, map: string){
    setMap(changeMap(map))
}

function LandingPage(){
    const { user } = useAuth()
    if(user){
        return <Navigate to="/home" replace/>
    }


    const [showSignup, setShowSignup] = useState<boolean>(false)
    const [map, setMap] = useState<string>(selectRandomMap)

    const handleSignupToggle = () => {setShowSignup(!showSignup)}
    return(
        <div className="bg-light-main min-h-screen w-full text-dark-sub text-xl flex flex-col items-center relative">
            
            <ImageBlurred fname={map ? imageMappingReverse[map] : null}/>
            {/*signin+up components*/}
            <div className="flex-1 h-screen flex flex-col justify-center relative mr-10">
                <div className="bg-dark-main/40 border-4 border-solid border-accent-default/60 rounded-xl py-40 px-10 flex flex-col gap-10 items-center">
                    <div className="text-3xl">
                        Sign In / Sign Up
                    </div>
                    {showSignup ? <SignUp setShowSignup={handleSignupToggle}/> : <SignIn setShowSignup={handleSignupToggle}/>}
                </div>
            </div>

            {/*guessing components*/}
            <div className="flex flex-col items-center relative w-full">
                <div className="bg-dark-main/40 rounded-t-xl flex flex-col items-center gap-4 shadow-2xl w-11/12 py-2">
                    {/* sample guessing */}
                    <div className="flex items-center gap-2 sticky bottom-0">
                        <GameSample map={map}/>
                        <button onClick={() => {handleMapChange(setMap, map)}} className="hover:cursor-pointer">
                            Random Map?
                        </button>
                    </div>

                </div>
            </div>


        </div>
    )
}

export default LandingPage 