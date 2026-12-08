import SignUpToggle from "../signuptoggle"

interface props{
    setShowSignup: () => void
}

function SignIn({setShowSignup}: props){
    const toggleText = "No Account? Sign Up"

    return(
        <div>
            <div>
                sign in stuff
            </div>
            <SignUpToggle setShowSignup={setShowSignup} text={toggleText}/>
            <div>
                'continue as guest for now' stuff goes here
            </div>
        </div>
    )
}

export default SignIn