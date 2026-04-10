import { useEffect, useState } from "react"
import MailIcon from '@mui/icons-material/Mail';
import DeleteIcon from '@mui/icons-material/Delete';
import axios from "../utils/axios"
import { toast } from "react-toastify"
import "../styling/adminTable.css"
import CustomTooltip from "../components/CustomTooltip";
import CircularProgress from "@mui/material/CircularProgress";

const AdminSubscribers = () => {
    const [subscribers, setSubscribers] = useState([])
    const [loading, setLoading] = useState(false)

    const contents = subscribers.map((subscriber) => {
        return(<tr key={subscriber._id}>
            <td style={{display: "flex", justifyContent: "space-between"}}>
                {subscriber.email}
                <CustomTooltip title="Remove email from subscription list">
                    <DeleteIcon
                        color="error"
                        onClick={() => handleRemove(subscriber.email)}
                    />
                </CustomTooltip>
            </td>
        </tr>)
    })
    
    const fetchSubscribers = async () => {
        try {
            setLoading(true)
            const response = await axios.get("/admin/subscribers")
            // console.log(response.data)
            setSubscribers(response.data.subscribers)
        } catch (error) {
            console.log(error)
        }
        finally{
            setLoading(false)
        }
    }

    const handleRemove = async (email) => {
        try {
            const _ = await axios.delete("/admin/subscribers", {data: { email }})
            fetchSubscribers()
            toast.success("Email removed from subscription list.")
        } catch (error) {
            console.log(error)
            toast.error("Error removing email from subscription list.")
        }
    }

    useEffect(()=> {
        // eslint-disable-next-line react-hooks/set-state-in-effect
        fetchSubscribers()
    },[])

    return(
    <>
    {loading ?
        <div className="admin-loading-text">
            <CircularProgress size="30px" color="success"/>
            <p>{`Loading Subcribers...`}</p>
        </div> :
        <div className="table-wrapper mobile-wrapper">
        <table>
            <tr>
                <th><div className="th-content"><MailIcon/>Email</div></th>
            </tr>
            {contents}
        </table>
    </div>}
    </>)
}

export default AdminSubscribers 
