import { Link, Outlet } from "react-router-dom"
import "../styling/navigation.css"
import PersonOutlineIcon from '@mui/icons-material/PersonOutline';
import ContactsIcon from '@mui/icons-material/Contacts';
import ShoppingBagIcon from '@mui/icons-material/ShoppingBag';
import Diversity1Icon from '@mui/icons-material/Diversity1';
import MarkEmailReadIcon from '@mui/icons-material/MarkEmailRead';
import ContentPasteIcon from '@mui/icons-material/ContentPaste';
import { useUser } from "../utils/contexts/userContext";
import { toast } from "react-toastify";
import { useNavigate, useLocation } from "react-router-dom";
import { useEffect } from "react"

const Admin = () => {

    const {user, isLoggedIn, loading} = useUser()
    const navigate = useNavigate()
    
    const location = useLocation()

    // console.log(user)
    // console.log(isLoggedIn)
    useEffect(() => {
        if (loading) return

        if(!isLoggedIn)
        {
            toast.info("Please Login to view this page.")
            navigate("/login")
        }

        if (user && !user.isAdmin) {
            toast.error("Unauthorized.")
            navigate("/unauthorized")
        }

        if (user?.isAdmin && location.pathname === "/admin") {
            navigate("/admin/users")
            //if the user is going to /admin in thr url, I'm redirecting to /admin/users
        }

        
    }, [user, location.pathname, isLoggedIn, loading])

    const styles = {flexDirection: "column", 
                    gap: "30px",
                    alignItems: "flex-start", 
                    margin: "20px 10px",
                    border: "2px solid #49926F",
                    boxShadow: "2px 2px 5px lightgrey",
                    borderRadius: "10px",
                    width: "fit-content",
                    height: "fit-content",
                    padding: "10px 20px"
                }

    const layout = {display: "flex", gap: "10px"}

    return(<>
        <div style={layout}>
            <nav className="navbar" style={styles}>
                <Link to="/admin/users" className="nav-item"><PersonOutlineIcon/>Users</Link>
                <Link to="/admin/contacts" className="nav-item"><ContactsIcon/>Contacts</Link>
                <Link to="/admin/adoption" className="nav-item"><Diversity1Icon/>Adoption</Link>
                <Link to="/admin/applications" className="nav-item"><ContentPasteIcon/>Applications</Link>
                <Link to="/admin/products" className="nav-item"><ShoppingBagIcon/>Products</Link>
                <Link to="/admin/subscribers" className="nav-item"><MarkEmailReadIcon/>Subscribers</Link>
            </nav>
            <Outlet/>
        </div>
    </>)
}

export default Admin