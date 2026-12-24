import SignUpToggle from "../landing/signuptoggle"
import { doSignIn } from "../../utils/auth/signin"
import { useState, type Dispatch, type SetStateAction } from "react"
import { useNavigate } from "react-router"
import type { NavigateFunction } from "react-router"
import type User from "../../types/user"
import { useAuth } from "../../contexts/authContext"


interface props{
    setShowSignup: () => void
}

interface handleSignInArgs{
    e: React.SubmitEvent<HTMLFormElement>;
    navigate: NavigateFunction;
    setErrorText: Dispatch<SetStateAction<string>>;
    user: User | undefined | null;
    setUser: Dispatch<SetStateAction<User | undefined | null>> 

}

async function handleSignIn({e, navigate, setErrorText, user, setUser}: handleSignInArgs){
    e.preventDefault()
    const form = e.target
    const formData = new FormData(form)

    const usernameEmail = formData.get("usernameEmail") as string;
    const password = formData.get("password") as string;
    const isPersistent = formData.has("isPersistent");
    
    const signinResult = await doSignIn({usernameEmail: usernameEmail, password: password, isPersistent: isPersistent}, user, setUser)
    const signinSuccess = signinResult.success
    const errorMessage = signinResult.errorMessage

    if(signinSuccess){
        navigate("/home")
    }
    else{
        setErrorText(errorMessage)
    }
}

function eText(error: string){
    return(
        <div>
            {error}
        </div>
    )
}

function SignIn({setShowSignup}: props){
    const [errorText, setErrorText] = useState<string>("") 
    const navigate = useNavigate()
    const toggleText = "No Account? Sign Up"

    const {user, setUser} = useAuth()

    return(
        <div>
            {/* sign in form */}
            <div>
                <form onSubmit={(e) => {handleSignIn({e, navigate, setErrorText, user, setUser})}} className="flex flex-col">
                    <div>
                        <input name="usernameEmail" placeholder="Username/Email" required/>
                    </div>
                    <div>
                        <input name="password" type="password" placeholder="Password" required/>
                    </div>
                    <div className="flex flex-col items-center mt-3">
                        <button type="submit" className="hover:cursor-pointer bg-accent-default/40 rounded-2xl p-1">Sign In</button>
                        <div>
                            <label className="hover:cursor-pointer">
                                <input name="isPersistent" type="checkbox"/>
                                Remember me
                            </label>    
                        </div>
                    </div>
                </form>
                {errorText === "" ? <span></span> : eText(errorText)}
            </div>

            <div className="mt-15">
                {/* signin VS signup toggle */}
                <div className="flex flex-col items-center">
                    <SignUpToggle setShowSignup={setShowSignup} text={toggleText}/>
                    <button className="hover:cursor-pointer">Alternatively, Play as Guest</button>
                </div>

                {/* enter as guest */}
                <div>
                </div>
            </div>

        </div>
    )
}

export default SignIn