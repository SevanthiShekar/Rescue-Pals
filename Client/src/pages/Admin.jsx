import { Link, Outlet } from "react-router-dom"
import "../styling/navigation.css"
import "../styling/admin.css"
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
import BackdropContent from "../components/BackdropContent";
import Backdrop from "@mui/material/Backdrop";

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

    //Including it outside useEffect as useEffect cannot return jsx
    if (loading) 
    return (
        <>
            <Backdrop
                sx={(theme) => ({ backgroundColor: '#e7e7e792', zIndex: theme.zIndex.drawer + 1 })}
                open={loading}>
                <BackdropContent title="Setting Things Up"/>
            </Backdrop>
        </>
    )

    if (!isLoggedIn || (user && !user.isAdmin)) return null

    return(<>
        <div className="admin-nav-layout">
            <div className="wrapper">
                <nav className="navbar admin-nav">
                    <Link to="/admin/users" className="nav-item"><PersonOutlineIcon/>Users</Link>
                    <Link to="/admin/contacts" className="nav-item"><ContactsIcon/>Contacts</Link>
                    <Link to="/admin/adoption" className="nav-item"><Diversity1Icon/>Adoption</Link>
                    <Link to="/admin/applications" className="nav-item"><ContentPasteIcon/>Applications</Link>
                    <Link to="/admin/products" className="nav-item"><ShoppingBagIcon/>Products</Link>
                    <Link to="/admin/subscribers" className="nav-item"><MarkEmailReadIcon/>Subscribers</Link>
                </nav>
            </div>
            <Outlet/>
        </div>
    </>)
}

export default Admin