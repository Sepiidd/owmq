import { useState } from "react"
import SignUp from "../components/signup/signup"
import SignIn from "../components/signin/signin"
import { imageMappingReverse } from "../utils/game-sample/answer-key"
import ImageBlurred from "../components/image-blurred"
import type { Dispatch, SetStateAction } from "react"
import GameSample from "../components/game-sample"

function selectRandomMap(){
    const optionKeys = Object.keys(imageMappingReverse)
    const select = Math.floor(Math.random() * (optionKeys.length-1)) //range is [0, optionKeys.length)
    return optionKeys[select]
}

function handleMapChange(setMap: Dispatch<SetStateAction<string>>){
    setMap(selectRandomMap())
}

function LandingPage(){
    const randomMap = selectRandomMap()
    const [showSignup, setShowSignup] = useState<boolean>(false)
    const [map, setMap] = useState<string>(randomMap)
    const text = "Guess Map Based Off Niche Map Screenshots and Audio Snippets"

    const handleSignupToggle = () => {setShowSignup(!showSignup)}
    return(
        <div className="bg-dark-main min-h-screen w-full text-dark-sub text-xl flex items-center relative">
            <ImageBlurred fname={map ? imageMappingReverse[map] : null}/>

            {/*guessing components*/}
            <div className="bg-dark-main flex-1 flex flex-col items-center relative">
               {text} 

                {/* sample guessing */}
                <div>
                    <GameSample map={map}/>
                    <button onClick={() => {handleMapChange(setMap)}} className="hover:cursor-pointer">
                        Randomize Preset Map?
                    </button>
                </div>
            </div>


            <div className="bg-dark-main border-l-8 border-solid border-accent-default h-screen flex flex-col justify-center relative">
                <div className="">
                    {showSignup ? <SignUp setShowSignup={handleSignupToggle}/> : <SignIn setShowSignup={handleSignupToggle}/>}
                </div>
            </div>
        </div>
    )
}

export default LandingPage 