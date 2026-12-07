import { useState } from "react"
import SignUp from "../components/signup/signup"
import SignIn from "../components/signin/signin"

function LandingPage(){
    const [showSignup, setShowSignup] = useState(false)

    const handleSignupToggle = () => {setShowSignup(!showSignup)}

    const backend_api = import.meta.env.VITE_API_URL
    console.log("backend api is", backend_api)

    return(
        <div>
            landing page

            <div>
                {showSignup ? <SignUp setShowSignup={handleSignupToggle}/> : <SignIn setShowSignup={handleSignupToggle}/>}
            </div>
        </div>
    )
}

export default LandingPage 