export async function getUser(id: number){
    const result = await fetch(`/api/authentication/user/${id}`)
    const body = await result.json()
    console.log("getUser | got response body:", body)

}