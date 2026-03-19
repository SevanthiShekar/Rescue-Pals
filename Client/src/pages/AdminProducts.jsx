import { useEffect, useState } from "react"
import LocalOfferIcon from '@mui/icons-material/LocalOffer';
import GridViewIcon from '@mui/icons-material/GridView';
import StoreIcon from '@mui/icons-material/Store';
import ContentPasteIcon from '@mui/icons-material/ContentPaste';
import CurrencyRupeeIcon from '@mui/icons-material/CurrencyRupee';
import InventoryIcon from '@mui/icons-material/Inventory';
import GroupIcon from '@mui/icons-material/Group';
import StarIcon from '@mui/icons-material/Star';
import ShoppingCartCheckoutIcon from '@mui/icons-material/ShoppingCartCheckout';
import Chip from "@mui/material/Chip";
import DrawIcon from '@mui/icons-material/Draw';
import axios from "../utils/axios"
import "../styling/adminTable.css"


const AdminProducts = () => {
    const [products, setProducts] = useState([])

    const contents = products.map((product) => {
        return(<tr key={product._id}>
            <td>{product.name}</td>
            <td>{product.category}</td>
            <td>{product.company}</td>
            <td>{product.description}</td>
            <td>{product.price}</td>
            <td>{product.quantity}</td>
            <td>{product.rating}</td>
            <td>{product.numReviews}</td>
            <td style={{textAlign: "center"}}><Chip
                size="small" variant="outlined"
                label={product.inStock ? "Yes" : "No"}
                color={product.inStock ? "success" : "default"}
            /></td>
        </tr>)
    })
    
    const fetchProducts = async () => {
        try {
            const response = await axios.get("/admin/products")
            // console.log(response.data.products)
            setProducts(response.data.products)
        } catch (error) {
            console.log(error)
        }
    }

    useEffect(()=> {
        // eslint-disable-next-line react-hooks/set-state-in-effect
        fetchProducts()
    },[])
    
    return(<div className="table-wrapper-2">
        <table>
            <tr>
                <th><div className="th-content"><LocalOfferIcon/>Name</div></th>
                <th><div className="th-content"><GridViewIcon/>Category</div></th>
                <th><div className="th-content"><StoreIcon/>Company</div></th>
                <th><div className="th-content"><ContentPasteIcon/>Description</div></th>
                <th><div className="th-content"><CurrencyRupeeIcon/>Price</div></th>
                <th><div className="th-content"><InventoryIcon/>Quantity</div></th>
                <th><div className="th-content"><StarIcon/>Rating</div></th>
                <th><div className="th-content"><GroupIcon/>Review Count</div></th>
                <th><div className="th-content"><ShoppingCartCheckoutIcon/>In Stock</div></th>
                <th><div className="th-content"><DrawIcon/>Actions</div></th>
            </tr>
            {contents}
        </table>
    </div>)
}

export default AdminProducts