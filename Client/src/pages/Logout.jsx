import { useEffect } from "react"
import { useNavigate } from "react-router-dom";
import { useUser } from "../utils/contexts/userContext";
import Backdrop from "@mui/material/Backdrop"
import BackdropContent from "../components/BackdropContent"

const Logout = () => {
    const {logoutUser} = useUser()
    const navigate = useNavigate()
    
    const loggingOut = async () => {
        await logoutUser()
        navigate("/login")
    }
    useEffect(() => {
        loggingOut()
    }, [])

    return(
        <Backdrop
            sx={(theme) => ({
                backgroundColor: '#e7e7e792',
                zIndex: theme.zIndex.drawer + 1
            })}
            open={true}
        >
            <BackdropContent title="Logging Out" />
        </Backdrop>
    )
}

export default Logout