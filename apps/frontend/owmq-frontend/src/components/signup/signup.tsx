import SignUpToggle from "../signuptoggle"
import { doSignUp } from "../../utils/signup/signup"

interface props{
    setShowSignup: () => void
}

function handleSignUp(e: React.SubmitEvent<HTMLFormElement>){
    e.preventDefault()
    const form = e.target
    const formData = new FormData(form)

    const email  = formData.get("email") as string;
    const username = formData.get("username") as string;
    const password = formData.get("password") as string;
    console.log("email", email, "username", username, "password", password)
    doSignUp({email, username, password})
    
}

function SignUp({setShowSignup}: props){
    const toggleText = "Already Have an Account? Sign In"

    return (
        <div>
            <div>
                <form onSubmit={handleSignUp}>
                    <div>
                        <span>email</span>
                        <input name="email" />
                    </div>
                    <div>
                        <span>username</span>
                        <input name="username"/>
                    </div>
                    <div>
                        <span>password</span>
                        <input name="password" type="password"/>
                    </div>
                    <button type="submit">Sign Up</button>
                </form>
            </div>
            Sign Up information stuff goes here

            <SignUpToggle setShowSignup={setShowSignup} text={toggleText}/>
        </div>
    )
}

export default SignUp