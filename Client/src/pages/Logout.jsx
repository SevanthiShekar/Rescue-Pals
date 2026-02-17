import { useEffect } from "react"
import { Navigate } from "react-router-dom";
import { useUser } from "../utils/contexts/userContext";

const Logout = () => {
    const {logoutUser} = useUser()
    
    useEffect(() => {
        logoutUser()
    }, [])

    return <Navigate to="/login"/>
}

export default Logout