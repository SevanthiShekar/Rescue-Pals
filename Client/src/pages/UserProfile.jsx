import Introduction from "../components/Introduction"
import { useUser } from "../utils/contexts/userContext"
import { toast } from "react-toastify"
import { Link, useNavigate } from "react-router-dom"
import { useEffect, useState } from "react"
import SectionHeading from "../components/SectionHeading"
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutline';
import CancelIcon from '@mui/icons-material/Cancel';
import CloseIcon from '@mui/icons-material/Close';
import Tooltip from '@mui/material/Tooltip';
import EditSquareIcon from '@mui/icons-material/EditSquare';
import "../styling/profilePage.css"
import axios from "../utils/axios"
import image from "../assets/Images/adoption/echo.jpeg"
import Chip from "@mui/material/Chip";

const UserProfile = () => {
    const { isLoggedIn, user, setUser } = useUser()
    const navigate = useNavigate()
    const [editing, setEditing] = useState(false)
    const [editingUser, setEditingUser] = useState(user)
    const [favourites, setFavourites] = useState([])

    useEffect(() => {
        // console.log(isLoggedIn)
        if (!isLoggedIn) {
            toast.info("Please Login to access your profile.")
            navigate("/login")
            return
        }

        // eslint-disable-next-line react-hooks/set-state-in-effect
        fetchFavourites()

    }, [isLoggedIn])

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

    const handleSave = async () => {
        try {
            // console.log(editing)
            const _ = await axios.put("/user", editingUser)
            // console.log(response)
            setUser(editingUser)
            toast.success(
                <div>
                    <div>Profle Details Updated!</div>
                </div>)
        } catch (error) {
            console.log(error)
            toast.error(
                error.response?.data?.message || ""
            );
        }
        finally {
            setEditing(false)
        }
    }

    const handleCancel = () => {
        setEditing(false)
        setEditingUser(user)
    }

    const handleRemove = async (animalId) => {
        try {
            // console.log(animalId)
            const _ = await axios.delete("/favourites", {
                            data: { animalId: animalId }
                        });
            /*Axios Signatures :)
              axios.post(url, data, config)
              axios.put(url, data, config)
              axios.delete(url, config) */
              /*So for delete config = { data: {...} } */
              //If you were to do ("/url", object) for delete, it wont work
            setUser(prevUser => ({
                ...prevUser,
                favourites: prevUser.favourites.filter(
                    fav => fav.animalId.toString() !== animalId.toString()
                )
            }));
            fetchFavourites()
            toast.info(
                <div>
                    <div>Removed From Favourites</div>
                </div>)
        } catch (error) {
            console.log(error)
            toast.error(
                error.response?.data?.message || ""
            );
        }
    }

    const handleInputChange = (event) => {

        let name = event.target.name
        let value = event.target.value

        setEditingUser(prev => ({
            ...prev,
            [name]: value
        }));
    }

    const fetchFavourites = async () => {
        try {
            const response = await axios.get("/favourites")
            // console.log("Response: ",response.data.user.favourites)
            setFavourites(response.data.user.favourites)
        } catch (error) {
            console.log(error)
            toast.error("Failed to load favourites")
        }
    }

    const favCards = favourites.map(fav => {
        const category = fav.category == "Fish" ? fav.category : `${fav.category}s`
        // console.log(fav)
        const url = `/adoption/${category[0].toLowerCase() + category.slice(1)}/${fav.animalId}`
        return (<>
                <div className="fav-item" key={fav.animalId}>
                    <Link to={url} className="fav-links">
                        <img src={image} />
                        <div className="animal-info">
                            <h1>{fav.animalName}</h1>
                            <Chip size="small" variant="outlined" label={category} color="info" />
                            <p>{fav.breed} - {fav.age} - {fav.sex}</p>
                            <p>{fav.location}</p>
                        </div>
                    </Link>
                    <div className="animal-info-2">
                        {tooltip("Remove from favourites", <CloseIcon onClick={() => handleRemove(fav.animalId)} fontSize="small"/>)}
                    </div>
                </div>
            </>
        )
    })

    const buttons = editing ?
        <div className="profile-buttons">
            {tooltip("Save Changes", <CheckCircleOutlineIcon onClick={handleSave} color="success" />)}
            {tooltip("Cancel Changes", <CancelIcon onClick={handleCancel} color="error" />)}
        </div> :
        <div className="profile-buttons">
            {tooltip("Edit Details", <EditSquareIcon onClick={() => setEditing(true)} color="info" />)}
        </div>

    return (<>
        <Introduction heading="Your Pawsonal Profile" subHeading="Update your details, share a little about yourself, and help future furry friends get to know you better." />
        <div className="profile-details">
            <SectionHeading title="Your Details" />
            <div className="profile-form">
                <div>
                    <label htmlFor="username">Username</label><br></br>
                    <input type="text" id="username" name="username" onChange={handleInputChange} autoComplete="off"
                        value={editingUser?.username} disabled={!editing} style={{ width: "200px" }}></input>
                </div>

                <div>
                    <label htmlFor="email">Email</label><br></br>
                    <input type="email" id="email" name="email" onChange={handleInputChange} autoComplete="off"
                        value={editingUser?.email} disabled={!editing} style={{ width: "300px" }}></input>
                </div>

                <div>
                    <label htmlFor="phone">Phone</label><br></br>
                    <input type="tel" id="phone" name="phone" onChange={handleInputChange}
                        inputMode="numeric" maxLength={10} pattern="[0-9]{10}" autoComplete="off"
                        value={editingUser?.phone} disabled={!editing} style={{ width: "150px" }}></input>
                </div>
                {buttons}
            </div>
        </div>
        <div className="profile-favourites">
            <SectionHeading title="Your Favourites" />
            <div className="fav-grid">
                {favCards}
            </div>
        </div>
    </>)
}

export default UserProfile