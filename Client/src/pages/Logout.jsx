import { useEffect } from "react"
import { Navigate } from "react-router-dom";
import { useUser } from "../utils/contexts/userContext";

const Logout = () => {
    const {setLoggedIn} = useUser()
    
    useEffect(() => {
        setLoggedIn(false);
    }, [setLoggedIn])

    return <Navigate to="/login"/>
}

export default Logout