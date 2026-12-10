import type { signInDto } from "../../types/signup/signinDto";

export async function doSignIn(signInInfo: signInDto){
    const result = await fetch("/api/authentication/signin", {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json'
        },
        body: JSON.stringify(signInInfo)
    });
    const body = await result.json()
    return body
}