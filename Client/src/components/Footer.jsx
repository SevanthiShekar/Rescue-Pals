import logo2 from "../assets/Images/logo2.png"
import InstagramIcon from '@mui/icons-material/Instagram'
import YouTubeIcon from '@mui/icons-material/YouTube'
import FacebookIcon from '@mui/icons-material/Facebook'
import { Link } from "react-router-dom"
import "../styling/footer.css"

const Footer = () => {
    return(<>
        <div className="footer">
            <img src={logo2} alt="Footer Logo" className="footer-logo"/>
            <div>
                <span style={{color: "#D2607C", fontFamily: "Alegreya Sans", fontSize: "18px"}}>&copy; 2026 Rescue Pals, Inc</span>
                <div className="icons">
                    <InstagramIcon style={{marginRight: "5px"}}/>
                    <YouTubeIcon style={{marginRight: "5px"}}/>
                    <FacebookIcon style={{marginRight: "5px"}}/>
                </div>
                <span style={{color: "#D2607C", fontFamily: "Alegreya Sans", fontSize: "16px", textAlign: "center"}}>Made by Sevanthi Shekar</span>
            </div>
            <div className="footer-nav">
                <Link to="/" className="foot-nav">Home</Link>
                <Link to="/adoption" className="foot-nav">Adoption</Link>
                <Link to="/products" className="foot-nav">Products</Link>
                <Link to="/about" className="foot-nav">About</Link>
                <Link to="/support&contact" className="foot-nav">Support&Contact</Link>
                <p className="policy">Privacy Policy & Terms</p>
            </div>
        </div>
    </>)
}

export default Footer