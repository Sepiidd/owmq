import type { signUpDto } from "../../types/signup/signupDto";

export async function doSignUp(signUpInfo: signUpDto){
    const result = await fetch("/api/authentication/signup", {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json'
        },
        body: JSON.stringify(signUpInfo)
    });
    const body = await result.json()
    return body
}