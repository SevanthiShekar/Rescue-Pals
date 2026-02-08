import { useContext, createContext } from "react"

export const UserContext = createContext(null)

export const useUser = () => {
    const context = useContext(UserContext)
    if(!context) //Incase you forget to wrap using Provider
    {
        throw new Error("useUser must be used within a UserProvider");
    }
    return context
}