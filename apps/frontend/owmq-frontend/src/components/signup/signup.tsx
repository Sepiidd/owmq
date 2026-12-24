import SignUpToggle from "../landing/signuptoggle"
import { doSignUp } from "../../utils/auth/signup"
import { useState } from "react"

interface props{
    setShowSignup: () => void
}

async function handleSignUp(e: React.SubmitEvent<HTMLFormElement>, setShowSignup: () => void, setSuccess: (success: boolean) => void){
    e.preventDefault()
    const form = e.target
    const formData = new FormData(form)

    const email  = formData.get("email") as string;
    const username = formData.get("username") as string;
    const password = formData.get("password") as string;
    var result = await doSignUp({email, username, password})
    result = result.result

    //set state to display message occurs here, triggering rerender (requires using useState hook then passing into arguments of this helper)
    //start timer to call setShowSignup for parent component to rerender

    if(result.succeeded){
        setSuccess(true)
        setTimeout(() => {
            setShowSignup()
        }, 2500)
    }
}

function SignUp({setShowSignup}: props){
    const toggleText = "Already Have an Account? Sign In"
    const [success, setSuccess] = useState<boolean>(false)

    return (
        <div>
            <div>
                <form onSubmit={(e) => {handleSignUp(e, setShowSignup, setSuccess)}}>
                    <div>
                        <span>email</span>
                        <input name="email" required/>
                    </div>
                    <div>
                        <span>username</span>
                        <input name="username" required/>
                    </div>
                    <div>
                        <span>password</span>
                        <input name="password" type="password" required/>
                    </div>
                    <button type="submit" className="hover:cursor-pointer">Sign Up</button>
                    {success && <span>Successfully Signed Up, Heading back to Sign In...</span>}
                </form>
            </div>
            <SignUpToggle setShowSignup={setShowSignup} text={toggleText}/>
        </div>
    )
}

export default SignUp