import Introduction from "../components/Introduction"
import { useUser } from "../utils/contexts/userContext"
import { toast } from "react-toastify"
import { Link, useNavigate } from "react-router-dom"
import { useEffect, useState } from "react"
import axios from "../utils/axios"
import Chip from "@mui/material/Chip";
import logo from "../assets/Images/logo.png"
import "../styling/cart.css"
import Tooltip from '@mui/material/Tooltip';
import CloseIcon from '@mui/icons-material/Close';
import CurrencyRupeeIcon from '@mui/icons-material/CurrencyRupee';
import Button from "../components/Button"
import Badge from '@mui/material/Badge';
import image from "../assets/Images/emptycart.png"

const UserCart = () => {
    const {isLoggedIn, user, setUser} = useUser()
    const navigate = useNavigate()
    const [userCart, setUserCart] = useState([])

    const tooltip = (title, element) => {
        return (
            <Tooltip
                title={title}
                arrow
                placement="top"
                slotProps={{
                    tooltip: {
                        sx: {
                            bgcolor: "#fff",
                            color: "#000",
                            border: "1px solid #d1d5db",
                            fontSize: "12px",
                            lineHeight: 1.6,
                            padding: "5px 10px",
                            borderRadius: "10px",
                            maxWidth: 300,
                            boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
                            whiteSpace: "pre-line"
                        }
                    },
                    arrow: {
                        sx: {
                            color: "#fff",
                            "&::before": {
                                border: "1px solid #d1d5db"
                            }
                        }
                    }
                }}
            >
                {element}
            </Tooltip>
        )
    }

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

    const items = userCart?.map(item => {
    // console.log("Inside map")
    return(
        <div className="cart-item" key={item._id}>
            <Link to={`/products/${item.category}/${item._id}`} className="fav-links">
                <Badge badgeContent={item.count} overlap="circular" color="success">
                    <img src={`http://localhost:4040/uploads/products/${item.images[0]}`} />
                </Badge>
                <div className="prod-info">
                    <h1>{item.name} <Chip size="small" variant="outlined" label={item.category[0].toUpperCase() + item.category.slice(1)} color="info"/></h1>
                    <p>{item.quantity} | &#8377;{" "}{item.price}</p>
                    <p>{item.company}</p>
                </div>
            </Link>
            <div className="prod-info-2">
                {tooltip("Remove from cart", <CloseIcon onClick={() => handleRemove(item._id)} fontSize="small"/>)}
            </div>
        </div>
    )})

    let total = 0;
    const bill = userCart?.map((item, index) => {
        total += item.price * item.count
        return(
            <div className="bill-item" key={index}>
                <h1>Item {index+1}</h1>
                <h1>Quantity: {item.count}</h1>
                <h1 className="price"><CurrencyRupeeIcon fontSize="small"/>{item.price * item.count}</h1>
            </div>
        )
    })

    const imgStyles = {
        width: "350px",
        height: "300px",
    }

    // console.log(userCart?.length)

    const handleRemove = async (productId) => {
        try {
            // console.log(productId)
            const _ = await axios.delete("/cart", {
                            data: { productId: productId }
                        });
            /*Axios Signatures :)
              axios.post(url, data, config)
              axios.put(url, data, config)
              axios.delete(url, config) */
              /*So for delete config = { data: {...} } */
              //If you were to do ("/url", object) for delete, it wont work
            setUser(prevUser => ({
                ...prevUser,
                cart: prevUser.cart.filter(
                    item => item.productId.toString() !== productId.toString()
                )
            }));
            fetchCart()
            toast.info(
                <div>
                    <div>Item Removed From Cart</div>
                </div>)
        } catch (error) {
            console.log(error)
            toast.error(
                error.response?.data?.message || ""
            );
        }
    }

    return(<>
        <Introduction heading="Your Goodies Basket" subHeading="All your chosen treats and treasures are waiting here, just one step away from making tails wag!"/>
        <div className="items-bill">
            <div className="items">
                <h1 className="title">Items:</h1>
                {userCart?.length > 0 ? items: 
                <div className="empty-cart">
                    <p>Nothing in Cart! Add items from the Products Page!</p>
                    <img src={image} alt="Empty Cart Image" style={imgStyles}/>
                </div>}
            </div>
            {userCart?.length > 0 && <div className="bill">
                <h1 className="title">Bill:</h1>
                <div className="bill-info">
                    <img src={logo}></img>
                    <h1>{user?.username}</h1>
                    <h1>{user?.email}</h1>
                    <h1>+91-{user?.phone}</h1>
                    <h1>Items: {userCart?.length}</h1>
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
            </div>}
        </div>
    </>)
}

export default UserCart