import { Link } from "react-router-dom"
import Introduction from "../components/Introduction"
import Button from "../components/Button"
import image from "../assets/Images/Unauthorized.png"

const Unauthorized = () => {
    const styles = {
        display: "flex",
        gap: "10px",
        marginLeft: "25px",
        marginTop: "10px"
    }
    const imgStyles = {
        width: "450px",
        height: "275px",
        marginLeft: "400px"
    }
    return(
        <>
            <Introduction 
                heading="Oops! This Area Is Off-Leash Only for Admins"
                subHeading="You don’t have permission to be here. Try logging in with an authorized account or head back home."
                />
            <div style={styles}>
                <Link to="/">
                    <Button title="HOME" color="#D2607C"/>
                </Link>
                <Link to="/support&contact">
                    <Button title="REPORT" color="#49926F"/>
                </Link>
            </div>
            <img src={image} alt="Unauthorized Page Image" style={imgStyles}/>
        </>
    )
}

export default Unauthorized