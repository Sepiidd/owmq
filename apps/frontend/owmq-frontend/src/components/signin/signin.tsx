import SignUpToggle from "../signuptoggle"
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
    user: User | undefined;
    setUser: Dispatch<SetStateAction<User | undefined>> 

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
                <form onSubmit={(e) => {handleSignIn({e, navigate, setErrorText, user, setUser})}}>
                    <div>
                        <input name="usernameEmail" placeholder="Username/Email"/>
                    </div>
                    <div>
                        <input name="password" type="password" placeholder="Password"/>
                    </div>
                    <div className="flex-col">
                        <button type="submit" className="hover:cursor-pointer">Sign In</button>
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

            <div className="mt-5">
                {/* signin VS signup toggle */}
                <div>
                    <SignUpToggle setShowSignup={setShowSignup} text={toggleText}/>
                </div>

                {/* enter as guest */}
                <div>
                    <button className="hover:cursor-pointer">Alternatively, Play as Guest</button>
                </div>
            </div>

        </div>
    )
}

export default SignIn