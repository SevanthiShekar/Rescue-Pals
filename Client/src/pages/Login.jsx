import Introduction from "../components/Introduction"
import { useState } from "react"
import login from "../assets/Images/login.png"
import Button from "../components/Button"
import { useNavigate } from "react-router-dom"
import axios from "../utils/axios"
import { useUser } from "../utils/contexts/userContext"
import "../styling/login.css"

const Login = () => {

    const [user, setUser] = useState({
            email: "",
            password: ""
        })
    
    const navigate = useNavigate()

    const {setLoggedIn} = useUser()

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
            const response = await axios.post("/login", user)
            console.log("Response: ",response)
            setLoggedIn(true)
            setUser({username: "", email: ""})
            navigate("/")
        } catch (error) {
            console.log(error)
        }
    }

    const styles = {
        width: "300px",
        marginTop: "10px",
        marginLeft: "70px"
    }

    return(<>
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