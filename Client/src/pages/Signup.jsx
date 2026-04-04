import Introduction from "../components/Introduction"
import signup from "../assets/Images/signup.png"
import "../styling/signup.css"
import Button from "../components/Button"
import { useEffect, useState } from "react"
import { useNavigate } from "react-router-dom"
import { useUser } from "../utils/contexts/userContext"
import axios from "../utils/axios"
import { toast } from "react-toastify"
import Backdrop from '@mui/material/Backdrop';
import BackdropContent from "../components/BackdropContent"

const Signup = () => {
    const [user, setUser] = useState({
        username: "",
        email: "",
        phone: "",
        password: ""
    })

    const navigate = useNavigate()

    const {setLoggedIn, isLoggedIn, checkAuth} = useUser()
    const [isLoading, setIsLoading] = useState(false)

    const handleInputChange = (event) => {
        let name = event.target.name
        let value = event.target.value

        setUser({
            ...user, [name]:value 
        });
    }

    const handleSubmit = async (event) => {
        event.preventDefault();
        // console.log(user);
        try {
            setIsLoading(true)
            const _ = await axios.post("/register", user)
            //console.log("Response: ",response)
            setLoggedIn(true)
            await checkAuth()
            setUser({username: "", email: "", phone: "", password: ""})
            toast.success(<div>
                <div>Registered Successfully!</div>
                <small>Redirected you to the home page.</small>
            </div>)
            setIsLoading(false)
            navigate("/")
        } catch (error) {
            console.log(error)
            setIsLoading(false)
            toast.error(
                error.response?.data?.message || "Sign Up failed"
            );
        }
    }

    const styles = {
        width: "300px",
        marginTop: "10px",
        marginLeft: "70px"
    }

    useEffect(()=> {
            if(isLoggedIn)
            {
                navigate("/")
            }
        }, [isLoggedIn])

    return (<>
        <Backdrop
            sx={(theme) => ({ backgroundColor: '#e7e7e792', zIndex: theme.zIndex.drawer + 1 })}
            open={isLoading}>
            <BackdropContent title="Signing Up"/>
        </Backdrop>
        <Introduction heading="Join the Pack!"
                      subHeading="Create your account and start making tails wag, hearts happy, and lives brighter today."/>
        <div className="signup-section">
            <img src={signup} alt="Dog asking you to signup"/>
            <form onSubmit={handleSubmit} className="signup-form">
                <label htmlFor="username">Username</label>
                <input type="text" id="username" placeholder="Enter Full Name" 
                        minLength={3} maxLength={255} autoComplete="off" required
                        name= "username" value = {user.username} onChange={handleInputChange}></input>

                <label htmlFor="email">Email</label>
                <input type="email" id="email" placeholder="Enter Email"
                        minLength={3} maxLength={255} autoComplete="off" required
                        name="email" value = {user.email} onChange={handleInputChange}></input>
                        
                <label htmlFor="phone">Phone</label>
                <input type="tel" id="phone" placeholder="Enter Phone Number"
                        inputMode="numeric" maxLength={10} pattern="[0-9]{10}" autoComplete="off" required
                        name="phone" value = {user.phone} onChange={handleInputChange}></input>

                <label htmlFor="password">Password</label>
                <input type="password" id="password" placeholder="Enter Password"
                        minLength={7} maxLength={1024} autoComplete="off" required
                        name="password" value = {user.password} onChange={handleInputChange}></input>
                <Button title="SIGN UP" color="#D2607C" style={styles}/>
            </form>
        </div>
    </>)
}

export default Signup