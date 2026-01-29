import { Link } from "react-router-dom"
import Button from "./Button"
import "../styling/navigation.css"

const Navigation = () => {
    return(<>
        <nav className="navbar">
            <div className="nav-sec1">
                <Link to="/" className="nav-item">Home</Link>
                <Link to="/adoption" className="nav-item">Adoption</Link>
                <Link to="/products" className="nav-item">Products</Link>
                <Link to="/about" className="nav-item">About</Link>
                <Link to="/support&contact" className="nav-item">Support&Contact</Link>
            </div>
            <div className="nav-sec2">
                <Link to="/login">
                    <Button title="LOGIN" color="#49926F"/>
                </Link>
                <Link to="/signup">
                    <Button title="SIGN UP" color="#D2607C"/>
                </Link>
            </div>
        </nav>
    </>)
}

export default Navigation