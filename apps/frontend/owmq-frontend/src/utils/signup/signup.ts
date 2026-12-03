import type { signUpDto } from "../../types/signup/signupDto";

export function doSignUp(signUpInfo: signUpDto){
    const {email, username, password} = signUpInfo
    // TODO
    console.log("in dosignup")
    console.log(email, username, password)
}