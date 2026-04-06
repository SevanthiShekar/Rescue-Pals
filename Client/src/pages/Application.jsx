import Introduction from "../components/Introduction"
import { useUser } from "../utils/contexts/userContext"
import { toast } from "react-toastify"
import { useNavigate, useLocation } from "react-router-dom"
import { useEffect, useState } from "react"
import Button from "../components/Button"
import "../styling/application.css"
import Alert from '@mui/material/Alert'
import logo from "../assets/Images/logo.png"
import logo2 from "../assets/Images/logo2.png"
import axios from "../utils/axios"
import Backdrop from "@mui/material/Backdrop"
import BackdropContent from "../components/BackdropContent"

const Application = () => {
    const {isLoggedIn, user, loading} = useUser()
    const navigate = useNavigate()
    const location = useLocation()
    const [message, setMessage] = useState("")
    const [isSubmitting, setIsSubmitting] = useState(false)

    useEffect(() => {
        if (loading) return
        if(!isLoggedIn)
        {
            toast.info("Please Login to book a visit.")
            navigate("/login")
        }
    }, [isLoggedIn])

    // console.log(location.state)
    // console.log(user)
    const animalData = location.state?.data
    const type = location.state?.type || ""

    const animalType = type === "fish" ?
                       type.charAt(0).toUpperCase() + type.slice(1) :
                       type.charAt(0).toUpperCase() + type.slice(1, -1)

    const animalCategory = type.charAt(0).toUpperCase() + type.slice(1)

    if (!animalData) {
        navigate(location.state?.from || "/adoption")
    }

    //?? fallback value is used only if value before ?? is null/undefined
    const animalBreedXSpecies = animalData?.breed ?? animalData?.species ?? "N/A";
    const animalSex = animalData?.sex ?? "N/A";

    const handleInputChange = (event) => {
        setMessage(event.target.value)
    }

    const handleSubmit = async (event) => {
        event.preventDefault()
        try {
            setIsSubmitting(true)
            const payload = {
                animalId: animalData._id,
                animalType,
                message
            }
            // console.log(payload)

            const response = await axios.post("/application", payload)
            setMessage("")
            toast.success(<div>
            <div>{response.data.message}!</div>
                <small>We'll contact you shortly.</small>
            </div>)

        } catch (error) {
            console.log(error)
            toast.info(<div>
            <div>{error.response?.data?.message || "Submission failed"}</div>
                <small>Please check the applications section in your profile for any updates.</small>
            </div>);
        }
        finally{setIsSubmitting(false)}
    }

    return(<>
        <Backdrop
            sx={(theme) => ({ backgroundColor: '#e7e7e792', zIndex: theme.zIndex.drawer + 1 })}
            open={isSubmitting}>
            <BackdropContent title="Submitting Application"/>
        </Backdrop>
        <Introduction heading="Adoption Application" 
         subHeading="Provide a few details to help us arrange your visit and ensure the best fit for you and the pet."/>

        <form className="application-form" onSubmit={handleSubmit}>
            <img src={logo} className="application-image"></img>
            <fieldset className="fieldset-1">
                <legend>Your Details</legend>
                <div>
                    <label htmlFor="username">Username</label><br></br>
                    <input type="text" id="username" name= "username" 
                       value = {user?.username} disabled style={{width: "200px"}}></input>
                </div>

                <div>
                    <label htmlFor="email">Email</label><br></br>
                    <input type="email" id="email" name="email"
                       value = {user?.email} disabled style={{width: "300px"}}></input>
                </div>
                        
                <div>
                    <label htmlFor="phone">Phone</label><br></br>
                    <input type="tel" id="phone" name="phone" 
                       value = {user?.phone} disabled style={{width: "150px"}}></input>
                </div>
            </fieldset>

            <fieldset className="fieldset-2">
                <legend>Selected Animal Details</legend>
                <div className="section-1">
                    <div>
                        <label htmlFor="animalName">Animal Name</label><br></br>
                        <input type="text" id="animalName" name= "animalName" 
                            value = {animalData?.name} disabled style={{width: "300px"}}></input>
                    </div>

                    <div>
                        <label htmlFor="animalCategory">Animal Category</label><br></br>
                        <input type="text" id="animalCategory" name= "animalCategory" 
                            value = {animalCategory} disabled style={{width: "130px"}}></input>
                    </div>
                </div>
                        
                <div className="section-2">
                    <div>
                        <label htmlFor="breed">Breed</label><br></br>
                        <input type="text" id="breed" name= "breed"
                            value = {animalBreedXSpecies} disabled style={{width: "300px"}}></input>
                    </div>

                    <div>
                        <label htmlFor="age">Age</label><br></br>
                        <input type="text" id="age" name= "age"
                            value = {animalData?.age} disabled style={{width: "150px"}}></input>
                    </div>

                    <div>
                        <label htmlFor="sex">Sex</label><br></br>
                        <input type="text" id="sex" name= "sex"
                            value = {animalSex} disabled style={{width: "100px"}}></input>
                    </div>
                </div>

                <label htmlFor="location">Location</label><br></br>
                <input type="text" id="location" name= "location" 
                       value = {animalData?.location} disabled style={{width: "300px"}}></input>
            </fieldset>

            <fieldset>
                <legend>Why do you want to meet this pet?</legend>
                <p>Please share your reason for requesting a visit with this animal.</p>
                <Alert severity="info" className="visit-info">
                    If you’d prefer to visit the shelter without choosing a specific pet, 
                    please submit a request through the form on our Support&Contact page.</Alert>
                <textarea id="message" minLength={10} maxLength={500} required
                          placeholder="Please state your reason here. Max: 500 characters." 
                          name="message" value={message} onChange={handleInputChange}/>
            </fieldset>

            <div className="button-image">
                <Button title={isSubmitting?  "SUBMITTING APPLICATION..." : "SUBMIT APPLICATION"} color="#D2607C"/>
                <img src={logo2}></img>
            </div>
        </form> 
    </>)
}

export default Application