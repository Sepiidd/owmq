import { useState } from "react"
import SignUp from "../components/signup/signup"
import SignIn from "../components/signin/signin"
import { imageMappingReverse } from "../utils/game-sample/answer-key"
import ImageBlurred from "../components/image-blurred"
import type { Dispatch, SetStateAction } from "react"
import GameSample from "../components/game-sample"

function selectRandomMap(){
    const optionKeys = Object.keys(imageMappingReverse)
    const select = Math.floor(Math.random() * (optionKeys.length)) //range is [0, optionKeys.length)
    return optionKeys[select]
}

function handleMapChange(setMap: Dispatch<SetStateAction<string>>){
    setMap(selectRandomMap())
}

function LandingPage(){
    const [showSignup, setShowSignup] = useState<boolean>(false)
    const [map, setMap] = useState<string>(selectRandomMap)
    const text = "Overwatch Map Guessing Game"

    const handleSignupToggle = () => {setShowSignup(!showSignup)}
    return(
        <div className="bg-light-main min-h-screen w-full text-dark-sub text-xl flex items-center relative">
            
            <ImageBlurred fname={map ? imageMappingReverse[map] : null}/>

            {/*guessing components*/}
            <div className="flex-1 flex flex-col items-center relative">
                <div className="bg-dark-main/40 py-10 px-10 border-4 border-solid border-accent-default/80 rounded-xl flex flex-col items-center gap-4 shadow-2xl">
                    <span className="text-2xl">
                        {text} 
                    </span>

                    {/* sample guessing */}
                    <div className="flex flex-col items-center gap-2">
                        <GameSample map={map}/>
                        <button onClick={() => {handleMapChange(setMap)}} className="hover:cursor-pointer">
                            Randomize Preset Map?
                        </button>
                    </div>

                </div>
            </div>


            {/*signin+up components*/}
            <div className=" h-screen flex flex-col justify-center relative mr-10">
                <div className="bg-dark-main/40 border-4 border-solid border-accent-default/80 rounded-xl py-40 px-10 flex flex-col gap-10 items-center">
                    <div className="text-3xl">
                        Sign In / Sign Up
                    </div>
                    {showSignup ? <SignUp setShowSignup={handleSignupToggle}/> : <SignIn setShowSignup={handleSignupToggle}/>}
                </div>
            </div>
        </div>
    )
}

export default LandingPage 