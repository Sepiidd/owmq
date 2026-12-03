import { useState } from "react"
import SignUp from "../components/signup/signup"
import SignIn from "../components/signin/signin"

function LandingPage(){
    const [showSignup, setShowSignup] = useState(false)

    const handleSignupToggle = () => {setShowSignup(!showSignup)}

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