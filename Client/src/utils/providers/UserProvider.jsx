import { UserContext } from "../contexts/userContext"
import { useState } from "react"
import axios from "../axios"
import { useEffect } from "react"

export const UserProvider = ({children}) => {
    
    const [isLoggedIn, setIsLoggedIn] = useState(false)
    const [user, setUser] = useState(null)
    const [loading, setLoading] = useState(true)

    const setLoggedIn = (value) => {
        // console.log("Called set Logged In Function")
        // console.log(value)
        setIsLoggedIn(value)
    }

    const logoutUser = async () => {
        try{
            await axios.post("/logout")
        // console.log(isLoggedIn)
        // console.log(response)
        }
        finally{
            setUser(null)
            setIsLoggedIn(false)
        }
    }

    const checkAuth = async () => {
        try {
            const res = await axios.get("/user")
            setUser(res.data.data)
            setIsLoggedIn(true)
        } catch {
            setUser(null)
            setIsLoggedIn(false)
        } finally {
            setLoading(false)
        }
    }

    useEffect( () => {
        checkAuth()
    }, [])

    return(
        <UserContext.Provider value={{
            setLoggedIn, user, isLoggedIn, setUser, logoutUser, loading,
            checkAuth
        }}>
            {children}
        </UserContext.Provider>
    )
}