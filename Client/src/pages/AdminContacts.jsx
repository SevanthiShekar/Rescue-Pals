import { useEffect, useState } from "react"
import BadgeIcon from '@mui/icons-material/Badge';
import MailIcon from '@mui/icons-material/Mail';
import MessageIcon from '@mui/icons-material/Message';
import DrawIcon from '@mui/icons-material/Draw';
import axios from "../utils/axios"
import "../styling/adminTable.css"
import { toast } from "react-toastify";
import DeleteIcon from '@mui/icons-material/Delete';
import CustomTooltip from "../components/CustomTooltip";
import CircularProgress from "@mui/material/CircularProgress";

const AdminContacts = () => {
    const [contacts, setContacts] = useState([])
    const [loading, setLoading] = useState(false)

    const contents = contacts.map((contact) => {
        return(<tr key={contact._id}>
            <td>{contact.username}</td>
            <td>{contact.email}</td>
            <td>{contact.message}</td>
            <td style={{textAlign: "center"}}>
                <CustomTooltip title="Remove Contact">
                    <DeleteIcon
                        color="error"
                        onClick={() => handleRemove(contact._id)}
                    />
                </CustomTooltip>
            </td>
        </tr>)
    })

    const fetchContacts = async () => {
        try {
            setLoading(true)
            const response = await axios.get("/admin/contacts")
            // console.log(response.data.users)
            setContacts(response.data.contacts)
        } catch (error) {
            console.log(error)
        }
        finally { setLoading(false) }
    }

    const handleRemove = async (id) => {
        try {
            const _ = await axios.delete("/admin/contacts", {data: { id }})
            fetchContacts()
            toast.success("Contact removed.")
        } catch (error) {
            console.log(error)
            toast.error("Error removing contact.")
        }
    }

    useEffect(()=> {
        // eslint-disable-next-line react-hooks/set-state-in-effect
        fetchContacts()
    },[])

    return(
    <>
    {loading ? 
    <div className="admin-loading-text">
        <CircularProgress size="30px" color="success"/>
        <p>Loading Contacts...</p>
    </div> :
    <div className="table-wrapper mobile-wrapper">
        <table>
            <tr>
                <th><div className="th-content"><BadgeIcon/>Username</div></th>
                <th><div className="th-content"><MailIcon/>Email</div></th>
                <th><div className="th-content"><MessageIcon/>Message</div></th>
                <th><div className="th-content"><DrawIcon/>Actions</div></th>
            </tr>
            {contents}
        </table>
    </div>}
    </>)
}

export default AdminContacts 
