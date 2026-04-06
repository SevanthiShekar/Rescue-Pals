import merch1 from "../assets/Images/companies/merch1.png"
import merch2 from "../assets/Images/companies/merch2.png"
import Button from "../components/Button"
import SectionHeading from "../components/SectionHeading"
import CurrencyRupeeIcon from '@mui/icons-material/CurrencyRupee';
import StarIcon from '@mui/icons-material/Star';
import Chip from "@mui/material/Chip";
import axios from "../utils/axios"
import "../styling/products.css"
import { useEffect, useRef, useState } from "react"
import { toast } from "react-toastify"
import { Link } from "react-router-dom";
import { useUser } from "../utils/contexts/userContext"
import Counter from "../components/Counter";
import CircularProgress from "@mui/material/CircularProgress";

const Products = () => {

    const [merch, setMerch] = useState([])
    const [categoryProd, setCategoryProd] = useState([])
    const [counts, setCounts] = useState({});
    const [activeCategory, setActiveCategory] = useState("cats");
    const [subscription, setSubscription] = useState("");
    const {user, setUser, isLoggedIn} = useUser()
    const [isLoading1, setIsLoading1] = useState(false)
    const [isLoading2, setIsLoading2] = useState(false)
    const [cartProdId, setCartProdId] = useState("")
    const [subLoading, setSubLoading] = useState(false)

    const prodsRef = useRef(null)

    const handleScroll = () => {
        prodsRef.current.scrollIntoView({
        behavior: "smooth",
        block: "start"
        });
    };

    const fetchMerchProducts = async () => {
        try {
            setIsLoading1(true)
            const response = await axios.get("/products/merch")
            // console.log(response)
            // images: ['1770835521579-merch_book.png']
            // name: "Rescue Pals Paw Print Notebook"
            // price: 229
            // quantity: "1 notebook"
            // _id: "692a072f36522b66d2b76f0b"

            setMerch(response.data.products)
        } catch (error) {
            console.log(error)
        }
        finally{setIsLoading1(false)}
    }

    const merch_cards = merch.map((m) => {
        const isInCart = user?.cart?.some(
            item => item.productId.toString() === m._id.toString()
        );

        return(
            isLoading1 ? 
                <div className="loading-text">
                    <CircularProgress size="30px" color="success"/>
                    <p>Loading Product...</p>
                </div> :
                <Link to={`/products/merch/${m._id}`} className="productlink" key={m._id}>
                <div className="product-card">
                    <img src={`${import.meta.env.VITE_API_URL}/uploads/products/${m.images[0]}`}></img>
                    <h1 className="title">{m.name} | {m.quantity}</h1>
                    <h1 className="rating-review"><StarIcon style={{color: "yellow"}}/>{m.rating} <small>({m.numReviews} Reviews)</small></h1>
                    <p><CurrencyRupeeIcon fontSize="small"/>{m.price.toLocaleString("en-IN")}</p>
                    {m.inStock && !isInCart && (
                        <div className="prod-count">
                            <Counter count={counts[m._id] || 1}
                                    setCount={(val) =>
                                        setCounts(prev => ({
                                            ...prev,
                                            [m._id]: typeof val === "function" ? val(prev[m._id] || 1) : val
                                        }))
                                    }/>
                        </div>
                    )}
                    {m.inStock ? 
                    <div className="cart-button">
                        {user?.cart?.some(item => item.productId.toString() === m._id.toString()) ? 
                        <Link to="/cart"><Button title="GO TO CART" color="#49926F"/></Link> :
                        <div onClick={(e) => 
                        {e.preventDefault();
                            e.stopPropagation();
                            addToCart(m._id)}}><Button title={cartProdId == m._id ? "ADDING TO CART..." : "ADD TO CART"} color="#49926F"/></div>}
                    </div> : 
                    <Chip
                        size="large" variant="outlined"
                        label="Out of Stock"
                        color="default"
                        className="cart-button"
                    />}
                </div>
            </Link>          
        )
    })

    const getCategoryProducts = async (category) => {
        try {
            setIsLoading2(true)
            const response = await axios.get(`/products/${category}`)
            // console.log(response.data.products)
            setCategoryProd(response.data.products)
        } catch (error) {
            console.log(error)
        }
        finally{ setIsLoading2(false) }
    }

    const prod_cards = categoryProd.map((prod) => {
        const isInCart = user?.cart?.some(
            item => item.productId.toString() === prod._id.toString()
        );
        return(
            <Link to={`/products/${activeCategory}/${prod._id}`} className="productlink" key={prod._id}>
            <div className="product-card">
                <img src={`${import.meta.env.VITE_API_URL}/uploads/products/${prod.images[0]}`}></img>
                <h1 className="title">{prod.name} | {prod.quantity}</h1>
                <h1 className="rating-review"><StarIcon style={{color: "yellow"}}/>{prod.rating} <small>({prod.numReviews} Reviews)</small></h1>
                <p><CurrencyRupeeIcon fontSize="small"/>{prod.price.toLocaleString("en-IN")}</p>
                {prod.inStock && !isInCart && (
                    <div className="prod-count">
                        <Counter count={counts[prod._id] || 1}
                                setCount={(val) =>
                                    setCounts(prev => ({
                                        ...prev,
                                        [prod._id]: typeof val === "function" ? val(prev[prod._id] || 1) : val
                                    }))
                                }/>
                    </div>
                )}
                {prod.inStock ? 
                <div className="cart-button">
                    {isInCart ? 
                    <Link to="/cart"><Button title="GO TO CART" color="#49926F"/></Link> :
                    <div onClick={(e) => 
                       {e.preventDefault();
                        e.stopPropagation();
                        addToCart(prod._id)}}>
                    <Button title={cartProdId == prod._id ? "ADDING TO CART..." : "ADD TO CART"} color="#49926F"/></div>
                    }
                </div> : 
                <Chip
                    size="large" variant="outlined"
                    label="Out of Stock"
                    color="default"
                    className="cart-button"
                />}
            </div>
            </Link>
        )
    })

    const handleCategoryClick = (category) => {
        setActiveCategory(category);
        getCategoryProducts(category);
    }

    const handleInputChange = async (event) => {
        setSubscription(event.target.value)
    }
    
    const handleSubscription = async () => {
        try {
            // console.log(subscription)
            if(!subscription.length > 0)
            {
                toast.info("Please enter a valid email id.");
                return
            }
            setSubLoading(true)
            const response = await axios.post(`/subscribe`, {email: subscription})
            // console.log(response)
            toast.success(<div>
                <div>{response.data.message}!</div>
                <small>Stay tuned for updates.</small>
            </div>)
        } catch (error) {
            console.log(error)
            toast.info("This email has already subscribed.");
        }
        finally{setSubLoading(false)}
    }

    const addToCart = async (productId) => {
        try {
            if (isLoggedIn) {
                setCartProdId(productId)
                const response = await axios.post("/cart", {productId, count: counts[productId] || 1})
                //console.log(response)
                setUser(prevUser => {
                    //preventing duplicates if user clicks twice continuously
                    //before API call completes
                    if (prevUser.cart.some(item => item.productId.toString() === productId.toString()))
                        return prevUser

                    return {
                        ...prevUser,
                        cart: [...prevUser.cart, { productId: productId, count: counts[productId] || 1 }]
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
        finally{setCartProdId("")}
    }

    useEffect(()=> {
        // eslint-disable-next-line react-hooks/set-state-in-effect
        fetchMerchProducts()
        getCategoryProducts("cats")
    },[])

    return (<>
        <div className="products-banner">
            <img src={merch1} alt="Dog and Cat" className="img-l"></img>
            <div className="info">
                <h1>SHOP WITH HEART</h1>
                <p>Every purchase helps us rescue and rehome pets in need. <br></br>
                   Look good, do good.</p>
                <div onClick={handleScroll}><Button title="SHOP NOW!" color="#D2607C"/></div>
            </div>
            <img src={merch2} alt="People Wearing Merch"></img>
        </div>
        <div className="featured-products" ref={prodsRef}>
            <SectionHeading title="Featured Products"/>
            <div className="featured-grid">
                {isLoading1 ? 
                <div className="loading-text">
                    <CircularProgress size="30px" color="success"/>
                    <p>Loading Products...</p>
                </div> : merch_cards}
            </div>
        </div>
        <div className="category-products">
            <SectionHeading title="Category Products"/>
            <div className="categories">
                <div className={`category ${activeCategory === "cats" ? "active" : ""}`} onClick={() => handleCategoryClick("cats")}><h1>CATS</h1></div>
                <div className={`category ${activeCategory === "dogs" ? "active" : ""}`} onClick={() => handleCategoryClick("dogs")}><h1>DOGS</h1></div>
                <div className={`category ${activeCategory === "birds" ? "active" : ""}`} onClick={() => handleCategoryClick("birds")}><h1>BIRDS</h1></div>
                <div className={`category ${activeCategory === "rabbits" ? "active" : ""}`} onClick={() => handleCategoryClick("rabbits")}><h1>RABBITS</h1></div>
                <div className={`category ${activeCategory === "fish" ? "active" : ""}`} onClick={() => handleCategoryClick("fish")}><h1>FISH & REPTILES</h1></div>              
            </div>
            <div className="category-grid">
                {isLoading2 ? 
                <div className="loading-text">
                    <CircularProgress size="30px" color="success"/>
                    <p>Loading Products...</p>
                </div> : prod_cards}
            </div>
        </div>
        
        <div className="subscribe">
            <SectionHeading title="Stay In The Loop"/>
            <p>Sign up to hear about new merch, limited drops, and Rescue Pals updates.</p>
            <input type="email" placeholder="Your Mail Address" onChange={handleInputChange}
                name="subscription" value={subscription} autoComplete="off" disabled={subLoading}/>
            <div className="subscribe-button" onClick={handleSubscription}><Button title={subLoading? "SUBSCRIBING...":"SUBSCRIBE"} color="#D2607C"/></div>
        </div>
    </>)
}

export default Products