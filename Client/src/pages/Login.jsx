import Introduction from "../components/Introduction"
import { useEffect, useState } from "react"
import login from "../assets/Images/login.png"
import Button from "../components/Button"
import { useNavigate } from "react-router-dom"
import axios from "../utils/axios"
import { useUser } from "../utils/contexts/userContext"
import "../styling/login.css"
import { toast } from "react-toastify"
import Backdrop from '@mui/material/Backdrop';
import BackdropContent from "../components/BackdropContent"

const Login = () => {

    const [user, setUser] = useState({
            email: "",
            password: ""
        })
    
    const navigate = useNavigate()
    const [isLoading, setIsLoading] = useState(false)

    const {setLoggedIn, isLoggedIn, checkAuth} = useUser()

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
            const response = await axios.post("/login", user)
            //console.log("Response: ",response)
            //console.log(response.data)
            setLoggedIn(true)
            await checkAuth()
            setUser({username: "", email: ""})
            toast.success(<div>
                <div>{response.data.message}!</div>
                <small>Redirected you to the home page.</small>
            </div>)
            setIsLoading(false)
            navigate("/")
        } catch (error) {
            console.log(error)
            setIsLoading(false)
            toast.error(
                error.response?.data?.message || "Login failed"
            );
        }
    }

    useEffect(()=> {
        if(isLoggedIn)
        {
            navigate("/")
        }
    }, [isLoggedIn])
    
    const styles = {
        width: "300px",
        marginTop: "10px",
        marginLeft: "70px"
    }

    return(<>
        <Backdrop
            sx={(theme) => ({ backgroundColor: '#e7e7e792', zIndex: theme.zIndex.drawer + 1 })}
            open={isLoading}>
            <BackdropContent title="Logging In"/>
        </Backdrop>
        <Introduction heading="Welcome Back, Friend!"
                      subHeading="Log in to continue your journey with pets waiting for love, we’ve missed you!"/>
        <div className="login-section">
            <img src={login} alt="Dog asking you to adopt"/>
            <form onSubmit={handleSubmit} className="login-form">
                <label htmlFor="email">Email</label>
                <input type="email" id="email" placeholder="Enter Email"
                        minLength={3} maxLength={255} autoComplete="off" required
                        name="email" value = {user.email} onChange={handleInputChange}></input>

                <label htmlFor="password">Password</label>
                <input type="password" id="password" placeholder="Enter Password"
                        minLength={7} maxLength={1024} autoComplete="off" required
                        name="password" value = {user.password} onChange={handleInputChange}></input>
                <Button title="LOGIN" color="#53A57D" style={styles}/>
            </form>
        </div>
    </>)
}

export default Login