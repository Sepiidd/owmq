import SignUpToggle from "../signuptoggle"
import { doSignIn } from "../../utils/auth/signin"

interface props{
    setShowSignup: () => void
}

function handleSignIn(e: React.SubmitEvent<HTMLFormElement>){
    e.preventDefault()
    const form = e.target
    const formData = new FormData(form)

    const usernameEmail = formData.get("usernameEmail") as string;
    const password = formData.get("password") as string;
    const isPersistent = formData.has("isPersistent");
    console.log("usernameEmail", usernameEmail, "password", password, "isPersistent", isPersistent)
    doSignIn({usernameEmail: usernameEmail, password: password, isPersistent: isPersistent})
}

function SignIn({setShowSignup}: props){
    const toggleText = "No Account? Sign Up"

    return(
        <div>
            {/* sign in form */}
            <div>
                <form onSubmit={handleSignIn}>
                    <div>
                        <span>Username/Email</span>
                        <input name="usernameEmail"/>
                    </div>
                    <div>
                        <span>password</span>
                        <input name="password" type="password"/>
                    </div>
                    <div>
                        <button type="submit">Sign In</button>
                        <input name="isPersistent" type="checkbox"/>
                    </div>
                </form>
            </div>

            {/* signin VS signup toggle */}
            <div>
                <SignUpToggle setShowSignup={setShowSignup} text={toggleText}/>
            </div>

            {/* skip signin/signup, enter as guest */}
            <div>
                'continue as guest for now' stuff goes here
            </div>
        </div>
    )
}

export default SignIn