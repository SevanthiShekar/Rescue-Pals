import { Link } from "react-router-dom"
import Introduction from "../components/Introduction"
import Button from "../components/Button"
import errorImg from "../assets/Images/Error404.png"
import "../styling/unauthorized.css"

const Error404 = () => {
    return(
        <>
            <Introduction heading="Uh-oh! Paws Took a Wrong Turn"
                          subHeading="We couldn’t find this page. Let’s get you back home or report this little mishap so we can fix it."/>
            <div className="redirect-buttons">
                <Link to="/">
                    <Button title="HOME" color="#D2607C"/>
                </Link>
                <Link to="/support&contact">
                    <Button title="REPORT" color="#49926F"/>
                </Link>
            </div>
            <img src={errorImg} alt="Error Page Image" className="img-style"/>
        </>
    )
}

export default Error404