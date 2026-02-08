import { UserContext } from "../contexts/userContext"
import { useEffect, useState } from "react"
import axios from "../axios"

export const UserProvider = ({children}) => {
    
    const [isLoggedIn, setIsLoggedIn] = useState(false)
    const [user, setUser] = useState(null)

    const setLoggedIn = (value) => {
        // console.log("Called set Logged In Function")
        // console.log(value)
        setIsLoggedIn(value)
    }

    const fetchUserData = async () => {
        const data = await axios.get("/user")
        // console.log("User data being set: ",data.data.data)
        setUser(data.data.data)
    }

    const logoutUser = async () => {
        const _ = await axios.post("/logout")
        // console.log(isLoggedIn)
        // console.log(response)
    }

    useEffect(() => {
        // console.log("Use Effect:", isLoggedIn)
        if(isLoggedIn)
        {
            // eslint-disable-next-line react-hooks/set-state-in-effect
            fetchUserData()
        }
        else
        {
            logoutUser()
        }
    }, [isLoggedIn])

    return(
        <UserContext.Provider value={{
            setLoggedIn, user, isLoggedIn
        }}>
            {children}
        </UserContext.Provider>
    )
}