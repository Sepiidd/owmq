import SignUpToggle from "../signuptoggle"
import { doSignUp } from "../../utils/auth/signup"

interface props{
    setShowSignup: () => void
}

async function handleSignUp(e: React.SubmitEvent<HTMLFormElement>, setShowSignup: () => void){
    e.preventDefault()
    const form = e.target
    const formData = new FormData(form)

    const email  = formData.get("email") as string;
    const username = formData.get("username") as string;
    const password = formData.get("password") as string;
    var result = await doSignUp({email, username, password})
    result = result.result
    console.log("result is", result)
    if(result.succeeded){
        console.log("showing signup")
        setShowSignup()
    }
}

function SignUp({setShowSignup}: props){
    const toggleText = "Already Have an Account? Sign In"

    return (
        <div>
            <div>
                <form onSubmit={(e) => {handleSignUp(e, setShowSignup)}}>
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
            <SignUpToggle setShowSignup={setShowSignup} text={toggleText}/>
        </div>
    )
}

export default SignUp