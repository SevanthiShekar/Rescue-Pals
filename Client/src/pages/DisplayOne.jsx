import { useEffect, useState } from "react"
import axios from "../utils/axios"
import { Link, useNavigate, useParams } from "react-router-dom"
// import image from "../assets/Images/adoption/echo.jpeg"
import "../styling/display-one.css"
import Button from "../components/Button"
import BeenhereIcon from '@mui/icons-material/Beenhere';
import PetsIcon from '@mui/icons-material/Pets';
import ScaleIcon from '@mui/icons-material/Scale';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import PsychologyIcon from '@mui/icons-material/Psychology';
import HomeIcon from '@mui/icons-material/Home';
import VaccinesIcon from '@mui/icons-material/Vaccines';
import LocalHospitalIcon from '@mui/icons-material/LocalHospital';
import AssignmentReturnIcon from '@mui/icons-material/AssignmentReturn';
import HealthAndSafetyIcon from '@mui/icons-material/HealthAndSafety';
import AccessibleIcon from '@mui/icons-material/Accessible';
import StickyNote2Icon from '@mui/icons-material/StickyNote2';
import CakeIcon from '@mui/icons-material/Cake';
import HistoryEduIcon from '@mui/icons-material/HistoryEdu';
import { useUser } from "../utils/contexts/userContext"
import { toast } from "react-toastify"
import FavoriteIcon from '@mui/icons-material/Favorite';
import CustomSwiper from "../components/CustomSwiper"
import Backdrop from "@mui/material/Backdrop"
import BackdropContent from "../components/BackdropContent"

const DisplayOne = () => {

    const {type, id} = useParams()
    // console.log(type)
    // console.log(id)
    const [data, setData] = useState({})
    const [isLoading, setIsLoading] = useState(false)
    const [buttonLoading, setIsButtonLoading] = useState(false)
    const { user, setUser, isLoggedIn} = useUser()
    const navigate = useNavigate()
    // console.log(user)

    /*
        // age:  "4 months"
        // breed: "White Shorthair"
        // fostered: {is_fostered: true, notes: 'Foster reports she naps ONLY on human chests.'}
        // images: []
        // location: "Bangalore"
        // name: "Mittens McSnuggle"
        // neutered: false
        // personality: (4) ['clingy', 'affectionate', 'soft', 'friendly']
        // returned: {was_returned: false, reason: ''}
        // sex: "Female"
        special_needs: {has_special_needs: false, notes: ''}
        // story: 
        // "Mittens McSnuggle was discovered glued (emotionally) to a security guard's shoe. She refused to stop cuddling."
        // vaccination: {vaccinated: false, clinic: 'N/A'}
        // weight: 2
        _id: "69260a926510a4b475a575df"
        */

    const fetchIndividualData = async () => {
        try {
            setIsLoading(true)
            const response = await axios.get(`/adoption/${type}/${id}`)
            // console.log(response)
            setData(response.data.data)
        } catch (error) {
            console.log(error)
        }
        finally{setIsLoading(false)}
    }

    // const personality = Array.isArray(data.personality)
    // ? data.personality //cause personality is string not array for birds and fish
    // : [data.personality];

    // personality.foreach((p) => p(0).toUpperCase()+p.slice)
    
    const category = type == "fish" ? 
                     type[0].toUpperCase() + type.slice(1) :
                     type[0].toUpperCase() + type.slice(1, -1)

    // console.log(category)
    const addToFav = async () => {
        try {
            //console.log(response)
            if (isLoggedIn) {
                setIsButtonLoading(true)
                const response = await axios.post("/favourites",
                                              { animalId: id.toString(), 
                                                category: category
                                              })
                setUser(prevUser => {
                    const alreadyExists = prevUser.favourites.some(
                        fav => fav.animalId.toString() === id.toString()
                    )

                    if (alreadyExists) return prevUser

                    return {
                        ...prevUser,
                        favourites: [
                            ...prevUser.favourites,
                            { animalId: id, category }
                        ]
                    }
                })

                toast.success(response.data.message)
            } 
            else {
                toast.info("Please Login or Sign Up to add to favourites.")
                navigate("/login")
            }
        } 
        catch (error) {
            console.log(error)
            toast.error(
                error.response?.data?.message || "Could not add to favourites"
            );
        }
        finally{ setIsButtonLoading(false) }
    }

    useEffect(() => {
        // eslint-disable-next-line react-hooks/set-state-in-effect
        fetchIndividualData()
    },[])

    return(<>
        <Backdrop
            sx={(theme) => ({ backgroundColor: '#e7e7e792', zIndex: theme.zIndex.drawer + 1 })}
            open={isLoading}>
            <BackdropContent title={`Loading Profile`}/>
        </Backdrop>
        <div className="animal-data">
            <div className="first-set-info">
                {user?.favourites?.some(fav => fav.animalId.toString() === id.toString()) && <FavoriteIcon color="error" fontSize="large" className="heart-icon"/>}
                <div className="adoption-swiper">
                    <CustomSwiper images={data.images} folder="adoption" subfolder={type}/>
                </div>
                {/* <img src={image}></img> */}
                <div>
                    <h1>{data.name}</h1>
                    <p><BeenhereIcon fontSize="small" className="icon"/><span> {data.breed == undefined ? "Species" : "Breed"}: </span>{data.breed == undefined ? data.species : data.breed}</p>
                    <p><CakeIcon fontSize="small" className="icon"/><span> Age: </span>{data.age}</p>
                    {data.species == undefined && <p><PetsIcon fontSize="small" className="icon"/><span> Sex: </span>{data.sex}</p>}
                    {data.weight != undefined && <p><ScaleIcon fontSize="small" className="icon"/><span> Weight: </span>{data.weight} kg</p>}
                    <p><LocationOnIcon fontSize="small" className="icon"/><span> Location: </span>{data.location}</p>
                    <p><PsychologyIcon fontSize="medium" className="icon"/><span> Personality: </span>{data.personality?.join(", ")}</p>
                    <div className="buttons">
                        {user?.favourites?.some(fav => fav.animalId.toString() === id.toString()) ?
                        <Link to="/profile">
                            <Button title="GO TO FAVOURITES" color="#D2607C"/>
                        </Link> :
                        <div onClick={addToFav}>
                            <Button title={buttonLoading? "ADDING TO FAVOURITES..." : "ADD TO FAVOURITES"} color="#D2607C"/>
                        </div>
                        }
                        <Link to={`https://rescue-pals-sevanthishekar.vercel.app/complete-application`}
                              state={{
                                        data,
                                        from: location.pathname,
                                        type: type
                                    }}>
                            <Button title="BOOK A VISIT" color="#49926F"/>
                        </Link>
                    </div>
                </div>
            </div>
            <p className="story"><HistoryEduIcon fontSize="medium" className="icon"/><span> About: </span>{data.story}</p>
            <div className="second-set-info">
                <div>
                    <p><VaccinesIcon fontSize="small" className="icon"/><span> Vaccinated: </span>{data.vaccination?.vaccinated? "Yes" : "No"}</p>
                    {data.vaccination?.vaccinated == true && <p><LocalHospitalIcon fontSize="small" className="icon"/><span> Vaccinated Clinic: </span>{data.vaccination?.clinic}</p>}
                    {data.neutered != undefined && <p><HealthAndSafetyIcon fontSize="small" className="icon"/><span> Neutered: </span>{data.neutered == true? "Yes": "No"}</p>}
                </div>
                <div>
                    {data.fostered != undefined && <p><HomeIcon fontSize="small" className="icon"/><span> Fostered: </span>{data.fostered.is_fostered == true? "Yes": "No"}</p>}
                    {data.fostered != undefined && data.fostered.is_fostered == true && <p><StickyNote2Icon fontSize="small" className="icon"/><span> Notes: </span>{data.fostered.notes}</p>}
                    {data.returned != undefined && <p><AssignmentReturnIcon fontSize="small" className="icon"/><span> Returned: </span>{data.returned.was_returned == true? "Yes": "No"}</p>}
                    {data.returned != undefined && data.returned.was_returned == true && <p><StickyNote2Icon fontSize="small" className="icon"/><span> Reason: </span>{data.returned.reason}</p>}
                    {data.special_needs != undefined && <p><AccessibleIcon fontSize="small" className="icon"/><span> Special Needs: </span>{data.special_needs.has_special_needs == true? "Yes": "No"}</p>}
                    {data.special_needs != undefined && data.special_needs.has_special_needs == true && <p><StickyNote2Icon fontSize="small" className="icon"/><span> Notes: </span>{data.special_needs.notes}</p>}
                </div>
            </div>
        </div>
    </>)
}

export default DisplayOne