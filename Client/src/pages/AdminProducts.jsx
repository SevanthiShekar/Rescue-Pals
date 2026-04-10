import { useEffect, useState } from "react"
import LocalOfferIcon from '@mui/icons-material/LocalOffer';
import GridViewIcon from '@mui/icons-material/GridView';
import StoreIcon from '@mui/icons-material/Store';
import ImageIcon from '@mui/icons-material/Image';
import ContentPasteIcon from '@mui/icons-material/ContentPaste';
import CurrencyRupeeIcon from '@mui/icons-material/CurrencyRupee';
import InventoryIcon from '@mui/icons-material/Inventory';
import GroupIcon from '@mui/icons-material/Group';
import StarIcon from '@mui/icons-material/Star';
import ShoppingCartCheckoutIcon from '@mui/icons-material/ShoppingCartCheckout';
import Chip from "@mui/material/Chip";
import DrawIcon from '@mui/icons-material/Draw';
import EditSquareIcon from '@mui/icons-material/EditSquare';
import DeleteIcon from '@mui/icons-material/Delete';
import CheckIcon from '@mui/icons-material/Check';
import CloseIcon from '@mui/icons-material/Close';
import Modal from '@mui/material/Modal';
import Box from '@mui/material/Box';
import CustomTooltip from "../components/CustomTooltip";
import axios from "../utils/axios"
import { toast } from "react-toastify";
import "../styling/adminTable.css"
import AddIcon from '@mui/icons-material/Add';
import "../styling/modal.css"
import CustomSwiper from "../components/CustomSwiper";
import CircularProgress from "@mui/material/CircularProgress";


const AdminProducts = () => {
    const [products, setProducts] = useState([])
    const [isOpen, setIsOpen] = useState(false)
    const [imagesOpen, setImagesOpen] = useState(false)
    const [activeImages, setActiveImages] = useState([])
    const [editingProduct, setEditingProduct] = useState({})
    const [newProduct, setNewProduct] = useState(false)
    const [loading, setLoading] = useState(false)
    const [isOpen2, setIsOpen2] = useState(false)
    const [deletingID, setDeletingId] = useState("")

    const handleDelete = (id) =>{
        setIsOpen2(true)
        setDeletingId(id)
    } 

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
            <td style={{textAlign: "center"}}>
                <CustomTooltip title="View Images">
                    <Chip
                        size="small" variant="outlined"
                        label="View" color="info"
                        onClick={() => 
                            {setImagesOpen(true)
                             setActiveImages(product.images)
                            }}
                        />
                </CustomTooltip>
            </td>
            <td style={{textAlign: "center"}}>
                <div className="buttons">
                    <CustomTooltip title="Edit Product">
                        <div className="edit-button" onClick={() => handleEdit(product)}>
                            <EditSquareIcon fontSize="xs"/>Edit
                        </div>
                    </CustomTooltip>

                    <CustomTooltip title="Delete Product">
                        <div className="delete-button" onClick={() => handleDelete(product._id)}>
                            <DeleteIcon fontSize="xs"/>Delete
                        </div>
                    </CustomTooltip>
                </div>
            </td>
        </tr>)
    })
    
    const fetchProducts = async () => {
        try {
            setLoading(true)
            const response = await axios.get("/admin/products")
            // console.log(response.data.products)
            setProducts(response.data.products)
        } catch (error) {
            console.log(error)
        }
        finally{
            setLoading(false)
        }
    }

    const addNewProduct = () => {
        setIsOpen(true)
        setEditingProduct({})
        setNewProduct(true)
    }

    const handleEdit = (product) => {
        setIsOpen(true)
        setEditingProduct(product)
    }
    
    const handleInputChange = (e) => {
        const { name, value } = e.target

        setEditingProduct({
            ...editingProduct,
            [name]: 
                name === "price" || name === "rating" || name === "numReviews"
                ? Number(value)
                : value
        })
    }

    const handleNewProduct = async (e) => {
        try {
            // console.log("Entered Function")
            e.preventDefault();
            const formData = new FormData()
            Object.keys(editingProduct).forEach(key => {
                if (key !== "imageFiles") {
                    formData.append(key, editingProduct[key])
                }
            })

            //For multiple images
            if (editingProduct.imageFiles) {
                editingProduct.imageFiles.forEach(file => {
                    formData.append("images", file)
                })
            }
            // formData.forEach((value, key) => {
            //     console.log(key, value)
            // })

            setLoading(true)
            const _ = await axios.post("/admin/products/add", formData)
            fetchProducts()
            toast.success("Product Added Successfully")
            setIsOpen(false)
            setNewProduct(false)

        } catch (error) {
            console.log(error)
            toast.error(
            <div>
                <div>Error Adding Product!</div>
                <small>{error.response?.data?.message}</small>
            </div>)
        }
        finally{
            setLoading(false)
            setIsOpen(false)
        }
    }

    const handleSave = async (e, id) => {
        try {
            e.preventDefault();
            // console.log("Entered Function")
            const formData = new FormData()
            Object.keys(editingProduct).forEach(key => {
                if (key !== "imageFiles") {
                    formData.append(key, editingProduct[key])
                }
            })

            //For multiple images
            if (editingProduct.imageFiles) {
                editingProduct.imageFiles.forEach(file => {
                    formData.append("images", file)
                })
            }
            // formData.forEach((value, key) => {
            //     console.log(key, value)
            // })

            setLoading(true)
            await axios.put(`/admin/products/edit/${id}`, formData)
            fetchProducts()
            toast.success("Product Updated Successfully")
        } catch (error) {
            console.log(error)
            toast.error("Error Updating Product")
        } finally {
            setLoading(false)
            setIsOpen(false)
        }
    }

    const deleteProduct = async () => {
        try {
            setLoading(true)
            await axios.delete(`/admin/products/delete/${deletingID}`)
            fetchProducts()
            toast.success("Product Deleted")
        } catch (error) {
            console.log(error)
            toast.error(error.response?.data?.message || "Error Deleting Product")
        }
        finally{
            setLoading(false)
            setIsOpen2(false)
        }
    }

    useEffect(()=> {
        // eslint-disable-next-line react-hooks/set-state-in-effect
        fetchProducts()
    },[])
    
    return(
    <div className="admin-products">
    <Modal open={imagesOpen} onClose={() => setImagesOpen(false)}>
        <Box className="modal-box">
            <CustomSwiper images={activeImages} folder="products"/>
        </Box>
    </Modal>
    <Modal open={isOpen}>
        <Box className="modal-box" style={{height: "90vh"}}>
            <h1 className="modal-heading">{newProduct ? "ADD PRODUCT" : "EDIT PRODUCT"}</h1>

            <form className="modal-form" onSubmit={newProduct ? (e) => handleNewProduct(e) : (e) => handleSave(e, editingProduct._id)}>
                <label htmlFor="name">Product Name</label>
                <input type="text" id="name" placeholder="Enter Product Name" minLength={2}
                    maxLength={255} autoComplete="off" required name="name"
                    value={editingProduct.name || ""} onChange={handleInputChange}
                />

                <label htmlFor="category">Category</label>
                <input type="text" id="category" placeholder="Enter Category (Ex: dogs, cats, merch, ...)"
                    minLength={2} maxLength={100} autoComplete="off" required
                    name="category" value={editingProduct.category || ""} onChange={handleInputChange}
                />

                <label htmlFor="company">Company</label>
                <input type="text" id="company" placeholder="Enter Company"
                    minLength={2} maxLength={100} autoComplete="off" required name="company"
                    value={editingProduct.company || ""} onChange={handleInputChange}
                />

                <label htmlFor="description">Description</label>
                <textarea id="description" placeholder="Enter Description" minLength={10}
                    maxLength={1000} autoComplete="off" required name="description"
                    value={editingProduct.description || ""} onChange={handleInputChange}
                />

                <label htmlFor="price">Price (₹)</label>
                <input type="number" id="price" placeholder="Enter Price" min={0}
                    step="0.01" required name="price" value={editingProduct.price || ""}
                    onChange={handleInputChange}
                />

                <label htmlFor="quantity">Quantity</label>
                <input type="text" id="quantity" placeholder="Enter Quantity (Ex: 1 box, 1 packet, 5kg, ...)"  autoComplete="off"
                    required name="quantity" value={editingProduct.quantity || ""}
                    onChange={handleInputChange}
                />

                <label htmlFor="rating">Rating</label>
                <input type="number" id="rating" placeholder="Enter Rating" min={1}
                    step="0.01" required name="rating" value={editingProduct.rating || ""}
                    onChange={handleInputChange}
                />

                <label htmlFor="numReviews">Review Count</label>
                <input type="number" id="numReviews" placeholder="Enter Review Count" min={1}
                    required name="numReviews" value={editingProduct.numReviews || ""}
                    onChange={handleInputChange}
                />

                <label>In Stock</label>
                <div style={{display: "flex", gap: "20px"}}>
                    <label>
                        <input type="radio" name="inStock" value="true"
                            checked={editingProduct.inStock === true}
                            onChange={() => setEditingProduct(prev => ({ ...prev, inStock: true }))}
                        />
                        Yes
                    </label>

                    <label>
                        <input type="radio" name="inStock" value="false"
                            checked={editingProduct.inStock === false}
                            onChange={() => setEditingProduct(prev => ({ ...prev, inStock: false }))}
                        />
                        No
                    </label>
                </div>

                <label>Product Images</label>
                <input
                    type="file"
                    multiple
                    required={newProduct} // only required when adding
                    onChange={(e) =>
                        setEditingProduct(prev => ({
                            ...prev,
                            imageFiles: Array.from(e.target.files)
                        }))
                    }
                />
                {newProduct ? <></> : <label><small>Note: Adding new images will remove existing ones.</small></label>}

                <div className="buttons">
                    <>
                        <button type="submit" className="save-button">
                            <CheckIcon/>
                            {newProduct 
                                ? (loading ? "Adding Product..." : "Add Product") 
                                : (loading ? "Saving Changes..." : "Save Changes")
                            }
                        </button>
                        <div className="cancel-button" onClick={() => {
                            setIsOpen(false)
                            setNewProduct(false)
                        }}>
                            <CloseIcon/>Discard Changes
                        </div>
                    </>
                </div>
            </form>
        </Box>
    </Modal>
    <Modal open={isOpen2}>
        <Box className="modal-box" style={{height: "fit-content"}}>
            <h1 className="modal-heading">DELETE PRODUCT</h1>
            <form className="modal-form">
                <p>Are you sure? This action cannot be undone.</p>
            </form>
            <div className="buttons">
                <>
                    <div className="cancel-button" onClick={deleteProduct}><CheckIcon/>
                    {loading ? "Deleting Product..." : "Delete Product"}
                    </div>
                    <div className="save-button" onClick={()=>{setIsOpen2(false)}}><CloseIcon/>Cancel Deletion</div>
                </>
            </div>
        </Box>
    </Modal>
    {loading ?
        <div className="admin-loading-text">
            <CircularProgress size="30px" color="success"/>
            <p>{`Loading Products...`}</p>
        </div> :
        <>
        <div className="add_button" onClick={addNewProduct}><AddIcon/>ADD PRODUCT</div>
        <div className="table-wrapper-2">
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
                    <th><div className="th-content"><ImageIcon/>Images</div></th>
                    <th><div className="th-content"><DrawIcon/>Actions</div></th>
                </tr>
                {contents}
            </table>
        </div>
        </>}
    </div>)
}

export default AdminProducts