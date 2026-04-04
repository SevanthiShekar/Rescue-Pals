import { useParams } from "react-router-dom"
import { useState } from "react"
import { useEffect } from "react"
import axios from "../utils/axios"
import StarIcon from '@mui/icons-material/Star';
import Chip from "@mui/material/Chip";
import Button from "../components/Button";
import CurrencyRupeeIcon from '@mui/icons-material/CurrencyRupee';
import GridViewIcon from '@mui/icons-material/GridView';
import StoreIcon from '@mui/icons-material/Store';
import ContentPasteIcon from '@mui/icons-material/ContentPaste';
import InventoryIcon from '@mui/icons-material/Inventory';
import "../styling/display-product.css"
import { useUser } from "../utils/contexts/userContext"
import { Link } from "react-router-dom";
import { toast } from "react-toastify"
import CustomSwiper from "../components/CustomSwiper";
import Counter from "../components/Counter";
import BackdropContent from "../components/BackdropContent";
import Backdrop from "@mui/material/Backdrop";

const DisplayProduct = () => {

    const {category, id} = useParams()
    // console.log(type)
    // console.log(id)
    const [data, setData] = useState()
    const [count, setCount] = useState(1);
    const [addingCart, setAddingCart] = useState(false)
    const [isLoading, setIsLoading] = useState(false)
    const {user, setUser, isLoggedIn} = useUser()

    /*
    category: "merch"
    company: "Rescue Pals"
    description: "White ceramic mug featuring the Rescue Pals logo printed on both sides."
    images: ['1770836163446-merch_mug.png']
    inStock: false
    name: "Rescue Pals Ceramic Mug"
    numReviews: 12
    price: 299
    quantity: "1 mug"
    rating: 4
    _id: "692a072f36522b66d2b76f05"
     */

    const fetchIndividualData = async () => {
        try {
            setIsLoading(true)
            const response = await axios.get(`/products/${category}/${id}`)
            // console.log(response)
            setData(response.data.products[0])
        } catch (error) {
            console.log(error)
        }
        finally{setIsLoading(false)}
    }

    const addToCart = async (productId) => {
        try {
            //console.log(response)
            if (isLoggedIn) {
                setAddingCart(true)
                const response = await axios.post("/cart", {productId, count})
                setUser(prevUser => {
                    //preventing duplicates if user clicks twice continuously
                    //before API call completes
                    if (prevUser.cart.some(item => item.productId.toString() === productId.toString())) 
                        return prevUser

                    return {
                        ...prevUser,
                        cart: [...prevUser.cart, { productId: productId, count: count }]
                    }
                })
                toast.success(response.data.message)
            } 
            else {
                toast.info("Please Login or Sign Up to add products to cart")
            }

        } catch (error) {
            console.log(error)
            toast.error(
                error.response?.data?.message || "Could not add to cart"
            );
        }
        finally{setAddingCart(false)}
    }

    useEffect(() => {
        // eslint-disable-next-line react-hooks/set-state-in-effect
        fetchIndividualData()
    }, [])

    // console.log(data)
    // console.log(user)
    return(<>
            <Backdrop
                sx={(theme) => ({ backgroundColor: '#e7e7e792', zIndex: theme.zIndex.drawer + 1 })}
                open={isLoading}>
                <BackdropContent title={`Loading Product`}/>
            </Backdrop>
            {!data ? null :
            <div className="individual-product">
            <div className="product-swiper">
                <CustomSwiper images={data.images} delay={3000} folder="products"/>
            </div>
            <div className={`info`}>
                <h1>{data.name}</h1>
                <p className="rating-review"><StarIcon style={{color: "yellow"}}/>{data.rating}<small>({data.numReviews} Reviews)</small></p>
                <p style={{marginTop: "10px"}}><span className="label-text"><GridViewIcon/>Category: </span>
                   <Chip size="large" variant="outlined" color="info"
                                                label={data.category[0].toUpperCase()+data.category.slice(1)} /></p>
                <p><span className="label-text"><StoreIcon/>Company:</span>{data.company}</p>
                <p><span className="label-text"><ContentPasteIcon/>Description: </span>{data.description}</p>
                <p><span className="label-text"><InventoryIcon/>Quantity: </span>{data.quantity}</p>
                <p className="price"><CurrencyRupeeIcon fontSize="medium"/>{data.price.toLocaleString("en-IN")}</p>
                {data.inStock ? 
                <div className="button">
                    {user?.cart?.some(item => item.productId.toString() === data._id.toString()) ? 
                    <Link to="/cart"><Button title="GO TO CART" color="#49926F"/></Link> :
                    <>
                        <div className="count"><Counter count={count} setCount={setCount}/></div>
                        <div onClick={() => addToCart(data._id)}><Button title={addingCart? "ADDING TO CART..." : "ADD TO CART"} color="#49926F"/></div>
                    </>}
                </div>
                : 
                <div className="button"><Chip
                    size="large" variant="outlined"
                    label="Out of Stock"
                    color="default"
                    className="cart-button"
                /></div>}
            </div>
        </div>}
    </>)
}

export default DisplayProduct