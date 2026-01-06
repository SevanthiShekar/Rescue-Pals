import logo from "../assets/Images/logo.png"
import Navigation from "./Navigation";
import "../styling/header.css"

const Header = () => {
    return(
    <>
        <header>
            <img src={logo} alt="Rescue Pals Logo"/>
            <Navigation/>
        </header>
    </>)
}

export default Header;