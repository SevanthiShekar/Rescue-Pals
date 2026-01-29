import { Link } from "react-router-dom"
import Introduction from "../components/Introduction"
import Button from "../components/Button"
import errorImg from "../assets/Images/Error404.png"

const Error404 = () => {
    const styles = {
        display: "flex",
        gap: "10px",
        marginLeft: "25px",
        marginTop: "10px"
    }
    const imgStyles = {
        width: "500px",
        height: "300px",
        marginLeft: "400px"
    }
    return(
        <>
            <Introduction heading="Uh-oh! Paws Took a Wrong Turn"
                          subHeading="We couldn’t find this page. Let’s get you back home or report this little mishap so we can fix it."/>
            <div style={styles}>
                <Link to="/">
                    <Button title="HOME" color="#D2607C"/>
                </Link>
                <Link to="/support&contact">
                    <Button title="REPORT" color="#49926F"/>
                </Link>
            </div>
            <img src={errorImg} alt="Error Page Image" style={imgStyles}/>
        </>
    )
}

export default Error404