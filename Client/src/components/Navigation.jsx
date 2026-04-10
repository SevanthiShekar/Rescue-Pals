import { Link } from "react-router-dom"
import Button from "./Button"
import { useUser } from "../utils/contexts/userContext"
import "../styling/navigation.css"
import Avatar from "@mui/material/Avatar"
import { useState } from "react"
import { pink } from '@mui/material/colors'
import Menu from "@mui/material/Menu"
import MenuItem from "@mui/material/MenuItem"
import AccountBoxIcon from '@mui/icons-material/AccountBox'
import DescriptionIcon from '@mui/icons-material/Description'
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart'
import Badge from '@mui/material/Badge';
import ListItemIcon from "@mui/material/ListItemIcon"
import ListItemText from "@mui/material/ListItemText"
import BackdropContent from "./BackdropContent"
import Backdrop from '@mui/material/Backdrop';
import MenuIcon from '@mui/icons-material/Menu'; 
import IconButton from '@mui/material/IconButton';

const Navigation = () => {

    const {isLoggedIn, user} = useUser()
    const [anchorEl, setAnchorEl] = useState(null)
    const [mobileOpen, setMobileOpen] = useState(false);
    const isOpen = Boolean(anchorEl)
    const isAdmin = user?.isAdmin

    const toggleMenu = (event) => {
    setAnchorEl(event.currentTarget)
    }

    const closeMenu = () => {
    setAnchorEl(null)
    }

    const buttons = isLoggedIn? 
    <>
        <Link to="/logout">
            <Button title="LOGOUT" color="#49926F"/>
        </Link>
        <Avatar sx={{ width: 42, height: 34, bgcolor: pink[300] }} variant="rounded"
                onClick={toggleMenu}>
            {user?.username?.split(" ").map(name => name[0]).join("")}
        </Avatar>
        <Menu anchorEl={anchorEl} open={isOpen} onClose={closeMenu}
            anchorOrigin={{
                vertical: "bottom",
                horizontal: "right",
            }}
            transformOrigin={{
                vertical: "top",
                horizontal: "right",
            }}
            sx={{
                "& .MuiPaper-root": {
                borderRadius: 2,
                mt: 0.5,
                minWidth: 180,
                fontFamily: "Exo 2, sans-serif",
                },

                // Menu item text
                "& .MuiListItemText-primary": {
                color: "#000",
                fontFamily: "Exo 2, sans-serif",
                fontSize: 16,
                fontWeight: 500,
                },

                // Icons
                "& .MuiListItemIcon-root": {
                minWidth: 32,
                color: "#49926F",
                },
            }}
        >
            <Link to="/profile" className="user-links">
                <MenuItem onClick={closeMenu}>
                    <ListItemIcon><AccountBoxIcon fontSize="small" /></ListItemIcon>
                    <ListItemText>Profile</ListItemText>
                </MenuItem>
            </Link>
            <Link to="/applications" className="user-links">
                <MenuItem onClick={closeMenu}>
                    <ListItemIcon><DescriptionIcon fontSize="small" /></ListItemIcon>
                    <ListItemText>Applications</ListItemText>
                </MenuItem>
            </Link>
            <Link to="/cart" className="user-links">
                <MenuItem onClick={closeMenu}>
                    <ListItemIcon>
                        <Badge badgeContent={user?.cart?.length || 0} color="success">
                            <ShoppingCartIcon fontSize="small" />
                        </Badge>
                    </ListItemIcon>
                    <ListItemText>Cart</ListItemText>
                </MenuItem>
            </Link>
        </Menu>
    </> :
    <>
        <Link to="/login">
            <Button title="LOGIN" color="#49926F"/>
        </Link>
        <Link to="/signup">
            <Button title="SIGN UP" color="#D2607C"/>
        </Link>
    </>

    return(<>
        {/* <Backdrop
            sx={(theme) => ({ backgroundColor: '#e7e7e792', zIndex: theme.zIndex.drawer + 1 })}
            open={loading}>
            <BackdropContent title="Setting Things Up"/>
        </Backdrop> */}
        <div className="hamburger-menu">
                <IconButton onClick={() => setMobileOpen(!mobileOpen)}>
                    <MenuIcon sx={{ color: '#49926F', fontSize: 32 }} />
                </IconButton>
        </div>
        <nav className="navbar">
            <div className={`nav-sec1 ${mobileOpen ? "active" : ""}`}>
                <Link to="/" className="nav-item" onClick={() => setMobileOpen(false)}>Home</Link>
                <Link to="/adoption" className="nav-item" onClick={() => setMobileOpen(false)}>Adoption</Link>
                <Link to="/products" className="nav-item" onClick={() => setMobileOpen(false)}>Products</Link>
                <Link to="/about" className="nav-item" onClick={() => setMobileOpen(false)}>About</Link>
                <Link to="/support&contact" className="nav-item" onClick={() => setMobileOpen(false)}>Support&Contact</Link>
                {isAdmin && <Link to="/admin" className="nav-item" onClick={() => setMobileOpen(false)}>Admin</Link>}
            </div>
            <div className="nav-sec2">
                {buttons}
            </div>
        </nav>
    </>)
}

export default Navigation