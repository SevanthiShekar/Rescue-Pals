import { useEffect, useState } from "react"
import BadgeIcon from '@mui/icons-material/Badge';
import MailIcon from '@mui/icons-material/Mail';
import LocalPhoneIcon from '@mui/icons-material/LocalPhone';
import DeleteIcon from '@mui/icons-material/Delete';
import EditSquareIcon from '@mui/icons-material/EditSquare';
import DrawIcon from '@mui/icons-material/Draw';
import CustomTooltip from "../components/CustomTooltip";
import CheckIcon from '@mui/icons-material/Check';
import { toast } from "react-toastify";
import CloseIcon from '@mui/icons-material/Close';
import Modal from '@mui/material/Modal';
import Box from '@mui/material/Box';
import axios from "../utils/axios"
import "../styling/adminTable.css"
import "../styling/modal.css"

const AdminUsers = () => {

    const [users, setUsers] = useState([])
    const [isOpen, setIsOpen] = useState(false)
    const [editingUser, setEditingUser] = useState({})

    const contents = users.map((user) => {
        return(<tr key={user._id}>
            <td>{user.username}</td>
            <td>{user.email}</td>
            <td>+91-{user.phone}</td>
            <td style={{textAlign: "center"}}>
                {user.isAdmin ? "--" :
                <div className="buttons">
                    <CustomTooltip title="Edit User">
                        <div className="edit-button" onClick={() => handleEdit(user)}><EditSquareIcon fontSize="xs"/>Edit</div>
                    </CustomTooltip>
                    <CustomTooltip title="Delete User">
                        <div className="delete-button" onClick={() => deleteUser(user._id)}><DeleteIcon fontSize="xs"/>Delete</div>
                    </CustomTooltip>
                </div>}
            </td>
        </tr>)
    })

    const handleEdit = (user) => {
        setIsOpen(true)
        setEditingUser(user)
    }

    const fetchUsers = async () => {
        try {
            const response = await axios.get("/admin/users")
            // console.log(response.data.users)
            setUsers(response.data.users)
        } catch (error) {
            console.log(error)
        }
    }

    const handleInputChange = (event) => {
        let name = event.target.name
        let value = event.target.value

        setEditingUser({
            ...editingUser, [name]:value
        });
    }

    const handleSave = async (id) => {
        // console.log(editingUser)
        try {
            const _ = await axios.put(`/admin/users/edit/${id}`, editingUser)
            fetchUsers()
            toast.success("User updated successfully")
        } catch (error) {
            console.log(error)
            toast.error("Error editing user")
        }
        finally{ 
            setIsOpen(false)
        }
    }

    const deleteUser = async (id) => {
        try {
            const _ = await axios.delete(`/admin/users/delete/${id}`)
            fetchUsers()
            toast.success("User Deleted")

        } catch (error) {
            console.log(error)
            toast.error("Error deleting user")
        }
    }

    useEffect(()=> {
        // eslint-disable-next-line react-hooks/set-state-in-effect
        fetchUsers()
    },[])

    return(
    <>
    <Modal open={isOpen}>
        <Box className="modal-box" style={{height: "55vh"}}>
            <h1 className="modal-heading">EDIT USER</h1>
            <form className="modal-form">
                <label htmlFor="username">Username</label>
                <input type="text" id="username" placeholder="Enter Full Name"
                        minLength={3} maxLength={255} autoComplete="off" required
                        name= "username" value = {editingUser.username} onChange={handleInputChange}></input>

                <label htmlFor="email">Email</label>
                <input type="email" id="email" placeholder="Enter Email"
                        minLength={3} maxLength={255} autoComplete="off" required
                        name="email" value = {editingUser.email} onChange={handleInputChange}></input>
                        
                <label htmlFor="phone">Phone</label>
                <input type="tel" id="phone" placeholder="Enter Phone Number"
                    inputMode="numeric" maxLength={10} pattern="[0-9]{10}" autoComplete="off" required 
                    name="phone" value = {editingUser.phone} onChange={handleInputChange}></input>
            </form>
            <div className="buttons">
                <>
                    <div className="save-button" onClick={()=>handleSave(editingUser._id)}><CheckIcon/>Save Changes
                    </div>
                    <div className="cancel-button" onClick={()=>{setIsOpen(false)}}><CloseIcon/>Discard Changes</div>
                </>
            </div>
        </Box>
    </Modal>
    <div className="table-wrapper mobile-wrapper">
        <table>
            <tr>
                <th><div className="th-content"><BadgeIcon/>Username</div></th>
                <th><div className="th-content"><MailIcon/>Email</div></th>
                <th><div className="th-content"><LocalPhoneIcon/>Phone</div></th>
                <th><div className="th-content"><DrawIcon/>Actions</div></th>
            </tr>
            {contents}
        </table>
    </div>
    </>)
}

export default AdminUsers