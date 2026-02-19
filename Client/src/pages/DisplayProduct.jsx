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
import "../styling/DisplayProduct.css"

const DisplayProduct = () => {

    const {category, id} = useParams()
    // console.log(type)
    // console.log(id)
    const [data, setData] = useState(null)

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
            const response = await axios.get(`/products/${category}/${id}`)
            // console.log(response)
            setData(response.data.products[0])
        } catch (error) {
            console.log(error)
        }
    }

    useEffect(() => {
        // eslint-disable-next-line react-hooks/set-state-in-effect
        fetchIndividualData()
    }, [])

    console.log(data)

    if (!data) return <p>Loading...</p>

    return(<>
        <div className="individual-product">
            <img src={`http://localhost:4040/uploads/products/${data.images[0]}`}></img>
            <div className="info">
                <h1>{data.name}</h1>
                <p className="rating-review"><StarIcon style={{color: "yellow"}}/>{data.rating}<small>({data.numReviews} Reviews)</small></p>
                <p className="price"><CurrencyRupeeIcon fontSize="medium"/>{data.price.toLocaleString("en-IN")}</p>
                <p><span className="label-text"><GridViewIcon/>Category: </span>
                   <Chip size="large" variant="outlined" color="info"
                                                label={data.category[0].toUpperCase()+data.category.slice(1)} /></p>
                <p><span className="label-text"><StoreIcon/>Company:</span>{data.company}</p>
                <p><span className="label-text"><ContentPasteIcon/>Description: </span>{data.description}</p>
                <p><span className="label-text"><InventoryIcon/>Quantity: </span>{data.quantity}</p>
                {data.inStock ? 
                <div className="button"><Button title="ADD TO CART" color="#49926F"/></div> : 
                <div className="button"><Chip
                    size="large" variant="outlined"
                    label="Out of Stock"
                    color="default"
                    className="cart-button"
                /></div>}
            </div>
        </div>
    </>)
}

export default DisplayProduct