import { API_BASE_URL } from "./config"



export const getAllUsers = async() => {
    const res = await fetch(`${API_BASE_URL}/users`,{
        method:"GET",
        headers:{
            'content-type':'application/json'   
        },
        cache:"no-store"


    })
    if(!res.ok) {
        throw new Error(`Could not load services (status ${res.status})`)
    }

    const users = await res.json();
    console.log(users,'users');
    return users;
}