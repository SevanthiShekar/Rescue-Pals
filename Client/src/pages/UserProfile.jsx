import Introduction from "../components/Introduction"
import { useUser } from "../utils/contexts/userContext"
import { toast } from "react-toastify"
import { Link, useNavigate } from "react-router-dom"
import { useEffect, useState } from "react"
import SectionHeading from "../components/SectionHeading"
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutline';
import CancelIcon from '@mui/icons-material/Cancel';
import Tooltip from '@mui/material/Tooltip';
import EditSquareIcon from '@mui/icons-material/EditSquare';
import "../styling/profilePage.css"
import axios from "../utils/axios"
import image from "../assets/Images/adoption/echo.jpeg"
import Chip from "@mui/material/Chip";

const UserProfile = () => {
    const {isLoggedIn, user} = useUser()
    const navigate = useNavigate()
    const [editing, setEditing] = useState(false)
    const [favourites, setFavourites] = useState([])

    useEffect(() => {
        // console.log(isLoggedIn)
        if(!isLoggedIn)
        {
            toast.info("Please Login to access your profile.")
            navigate("/login")
            return
        }

        // eslint-disable-next-line react-hooks/set-state-in-effect
        fetchFavourites()

    }, [isLoggedIn])

    const tooltip = (title, element) => {
        return(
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

    const handleSave = () => {
        try {
            console.log(editing)
        } catch (error) {
            console.log(error)
        }
        finally {
            setEditing(false)
        }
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
    return(
        <Link to={url} className="fav-links">
            <div className="fav-item" key={fav._id}>
                <img src={image} />
                <div className="animal-info">
                    <h1>{fav.animalName}</h1>
                    <p>{fav.breed} - {fav.age} - {fav.sex}</p>
                    <p>{fav.location}</p>
                </div>
                <div className="animal-info-2">
                    <p>
                        <Chip size="small" variant="outlined" label={category} color="info"/>
                    </p>
                </div>
            </div>
        </Link>
    )})

    const buttons = editing ? 
    <div className="profile-buttons">
        {tooltip("Save Changes", <CheckCircleOutlineIcon onClick={handleSave}/>)}
        {tooltip("Cancel Changes", <CancelIcon onClick={() => setEditing(false)}/>)} 
    </div> : 
    <div className="profile-buttons">
        {tooltip("Edit Details", <EditSquareIcon onClick={() => setEditing(true)}/>)}
    </div>

    return(<>
        <Introduction heading="Your Pawsonal Profile" subHeading="Update your details, share a little about yourself, and help future furry friends get to know you better."/>
        <div className="profile-details">
            <SectionHeading title="Your Details"/>
            <div className="profile-form">
                <div>
                    <label htmlFor="username">Username</label><br></br>
                    <input type="text" id="username" name= "username" 
                       value = {user?.username} disabled={!editing} style={{width: "200px"}}></input>
                </div>

                <div>
                    <label htmlFor="email">Email</label><br></br>
                    <input type="email" id="email" name="email"
                       value = {user?.email} disabled={!editing} style={{width: "300px"}}></input>
                </div>
                        
                <div>
                    <label htmlFor="phone">Phone</label><br></br>
                    <input type="tel" id="phone" name="phone" 
                       value = {user?.phone} disabled={!editing} style={{width: "150px"}}></input>
                </div>
                {buttons}
            </div>
        </div>
        <div className="profile-favourites">
            <SectionHeading title="Your Favourites"/>
            <div className="fav-grid">
                {favCards}
            </div>
        </div>
    </>)
}

export default UserProfile