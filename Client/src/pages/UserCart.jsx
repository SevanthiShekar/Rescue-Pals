import Introduction from "../components/Introduction"
import { useUser } from "../utils/contexts/userContext"
import { toast } from "react-toastify"
import { useNavigate } from "react-router-dom"
import { useEffect, useState } from "react"
import axios from "../utils/axios"
import Chip from "@mui/material/Chip";
import logo from "../assets/Images/logo.png"
import "../styling/cart.css"
import CurrencyRupeeIcon from '@mui/icons-material/CurrencyRupee';
import Button from "../components/Button"

const UserCart = () => {
    const {isLoggedIn, user} = useUser()
    const navigate = useNavigate()
    const [userCart, setUserCart] = useState(null)

    const fetchCart = async () => {
        try {
            const response = await axios.get("/cart")
            // console.log("Response: ",response.data.userCart)
            setUserCart(response.data.userCart)
        } catch (error) {
            console.log(error)
            toast.error("Failed to load cart")
        }
    }

    useEffect(() => {
        // console.log(isLoggedIn)
        if(!isLoggedIn)
        {
            toast.info("Please Login to access your cart.")
            navigate("/login")
            return
        }

        // eslint-disable-next-line react-hooks/set-state-in-effect
        fetchCart()

    }, [isLoggedIn])

    // console.log(userCart)
    // console.log(userCart?.cart)

    const items = userCart?.cart?.map(item => {
    // console.log("Inside map")
    return(
        <div className="cart-item" key={item._id}>
            <img src={`http://localhost:4040/uploads/products/${item.images[0]}`} />
            <div className="prod-info">
                <h1>{item.name} <Chip size="small" variant="outlined" label={item.category[0].toUpperCase() + item.category.slice(1)} color="info"/></h1>
                <p>{item.company}</p>
            </div>
            <div className="prod-info-2">
                <h1>{item.quantity} | <CurrencyRupeeIcon fontSize="small"/>{item.price}</h1>
            </div>
        </div>
    )})

    let total = 0;
    const bill = userCart?.cart?.map((item, index) => {
        total += item.price
        return(
            <div className="bill-item">
                <h1>Item {index+1}</h1>
                <h1 className="price"><CurrencyRupeeIcon fontSize="small"/>{item.price}</h1>
            </div>
        )
    })

    return(<>
        <Introduction heading="Your Goodies Basket" subHeading="All your chosen treats and treasures are waiting here, just one step away from making tails wag!"/>
        <div className="items-bill">
            <div className="items">
                <h1 className="title">Items:</h1>
                {items}
            </div>
            <div className="bill">
                <h1 className="title">Bill:</h1>
                <div className="bill-info">
                    <img src={logo}></img>
                    <h1>{user?.username}</h1>
                    <h1>{user?.email}</h1>
                    <h1>+91-{user?.phone}</h1>
                    <h1>Item Count: {userCart?.cart?.length}</h1>
                    {bill}
                    <div className="bill-item total">
                        <h1>Total: </h1>
                        <h1 className="price"><CurrencyRupeeIcon fontSize="small"/>{total}</h1>
                    </div>
                    <div>
                        <Button title="PAY NOW" color="#D2607C"
                                style={{display: "block", margin: "0 auto"}}/>
                    </div>
                </div>
            </div>
        </div>
    </>)
}

export default UserCart