import Introduction from "../components/Introduction"
import { useUser } from "../utils/contexts/userContext"
import { toast } from "react-toastify"
import { useNavigate } from "react-router-dom"
import { useEffect } from "react"

const UserProfile = () => {
    const {isLoggedIn} = useUser()
    const navigate = useNavigate()

    useEffect(() => {
        if(!isLoggedIn)
        {
            toast.info("Please Login to access your profile.")
            navigate("/login")
        }
    }, [isLoggedIn])

    return(<>
        <Introduction heading="Your Pawsonal Profile" subHeading="Update your details, share a little about yourself, and help future furry friends get to know you better."/>
    </>)
}

export default UserProfile