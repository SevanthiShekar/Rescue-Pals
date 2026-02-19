import Introduction from "../components/Introduction"
import { useUser } from "../utils/contexts/userContext"
import { toast } from "react-toastify"
import { useNavigate } from "react-router-dom"
import { useEffect } from "react"

const UserCart = () => {
    const {isLoggedIn} = useUser()
    const navigate = useNavigate()

    useEffect(() => {
        if(!isLoggedIn)
        {
            toast.info("Please Login to access your cart.")
            navigate("/login")
        }
    }, [isLoggedIn])

    return(<>
        <Introduction heading="Your Goodies Basket" subHeading="All your chosen treats and treasures are waiting here, just one step away from making tails wag!"/>
    </>)
}

export default UserCart