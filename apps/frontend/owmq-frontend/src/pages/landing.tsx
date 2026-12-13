import { useState } from "react"
import SignUp from "../components/signup/signup"
import SignIn from "../components/signin/signin"

function LandingPage(){
    const [showSignup, setShowSignup] = useState(false)

    const handleSignupToggle = () => {setShowSignup(!showSignup)}

    const backend_api = import.meta.env.VITE_API_URL
    console.log("backend api is", backend_api)

    return(
        <div className="bg-dark-main min-h-screen w-full text-dark-sub text-xl flex items-center justify-center">
            <div className="flex-1 flex justify-center"> {/* left logo + desc */}
               {"Overwatch Map (Music) Quiz"} 
            </div>

            <div className="border-l-5 border-solid border-accent-default h-screen flex flex-col justify-center">
                <div className="">
                    {showSignup ? <SignUp setShowSignup={handleSignupToggle}/> : <SignIn setShowSignup={handleSignupToggle}/>}
                </div>

            </div>
        </div>
    )
}

export default LandingPage 