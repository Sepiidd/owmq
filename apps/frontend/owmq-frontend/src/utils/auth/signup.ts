import type { signUpDto } from "../../types/signup/signupDto";

export async function doSignUp(signUpInfo: signUpDto){
    // TODO
    console.log("in dosignup")
    const {email, username, password} = signUpInfo
    console.log(email, username, password)

    const result = await fetch("/api/authentication/signup", {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json'
        },
        body: JSON.stringify(signUpInfo)
    });
    const body = await result.json()
    console.log("response body from server is", body)
}