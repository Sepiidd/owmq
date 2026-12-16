import { useState } from "react"
import SignUp from "../components/signup/signup"
import SignIn from "../components/signin/signin"

function LandingPage(){
    const [showSignup, setShowSignup] = useState<boolean>(false)
    const text = "Guess Map Based Off Niche Map Screenshots and Audio Snippets"

    const handleSignupToggle = () => {setShowSignup(!showSignup)}
    return(
        <div className="bg-dark-main min-h-screen w-full text-dark-sub text-xl flex items-center justify-center">
            <div className="flex-1 flex justify-center"> {/* left logo + desc */}
               {text} 
            </div>

            <div className="border-l-8 border-solid border-accent-default h-screen flex flex-col justify-center">
                <div className="">
                    {showSignup ? <SignUp setShowSignup={handleSignupToggle}/> : <SignIn setShowSignup={handleSignupToggle}/>}
                </div>
            </div>
        </div>
    )
}

export default LandingPage 