import { useEffect, useState } from "react"
import BadgeIcon from '@mui/icons-material/Badge';
import MailIcon from '@mui/icons-material/Mail';
import MessageIcon from '@mui/icons-material/Message';
import LocalPhoneIcon from '@mui/icons-material/LocalPhone';
import FactCheckIcon from '@mui/icons-material/FactCheck';
import EventIcon from '@mui/icons-material/Event';
import Tooltip from "@mui/material/Tooltip";
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import CancelIcon from '@mui/icons-material/Cancel';
import DrawIcon from '@mui/icons-material/Draw';
import axios from "../utils/axios"
import "../styling/adminTable.css"
import Chip from "@mui/material/Chip";
import { LocalOffer, AccessTime, Pets, Wc, LocationOn, Category} from "@mui/icons-material";
import { toast } from "react-toastify";

const AdminApplications = () => {
    const [applications, setApplications] = useState([])

    const color = { "approved": "success", "rejected": "error", "pending": "default"}

    const tooltip = (title, element) => {
        return(
        <Tooltip
                title={title}
                arrow
                slotProps={{
                    tooltip: {
                    sx: {
                        bgcolor: "#fff",
                        color: "#000",
                        border: "1px solid #d1d5db",
                        fontSize: "13px",
                        lineHeight: 1.6,
                        padding: "10px 14px",
                        borderRadius: "10px",
                        maxWidth: 300,
                        boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
                        whiteSpace: "pre-line"
                    }
                    },
                    arrow: {
                    sx: {
                        color: "#fff",
                        "&::before": {
                        border: "1px solid #d1d5db"
                        }
                    }
                    }
                }}
            >
                {element}   
            </Tooltip>
        )
    }

    const contents = applications.map((application) => {
        return(<tr key={application._id}>
            <td>{application.user.name}</td>
            <td>{application.user.email}</td>
            <td>+91-{application.user.phone}</td>
            <td>{application.animalName}</td>
            <td>{application.animalType}</td>
            <td>{application.breed}</td>
            <td>{application.age}</td>
            <td>{application.sex}</td>
            <td>{application.location}</td>
            <td>
                {tooltip( `${application.message}`, <span className="truncate">{application.message}</span>)}
            </td>
            <td style={{textAlign: "center"}}>
            <Chip
                size="small" variant="outlined"
                label={application.status[0].toUpperCase() + application.status.slice(1)}
                color={color[application.status]}
            /></td>
            <td> {new Date(application.submitted).toLocaleString("en-IN", {
                day: "numeric",
                month: "short",
                year: "numeric",
                hour: "2-digit",
                minute: "2-digit",
                second: "2-digit"
            })}</td>
            <td style={{textAlign: "center"}}>
                {application.status == "pending" ?
                <div style={{display: "flex", gap: "10px", justifyContent: "center"}}>
                    {tooltip("Approve Application", <CheckCircleIcon color="success" onClick={() => handleAction("approved", application._id)}/>)}
                    {tooltip("Reject Application", <CancelIcon color="error" onClick={() => handleAction("rejected", application._id)}/>)}  
                </div> : "Action Completed"}
            </td>
        </tr>)
    })

    const fetchApplications = async () => {
        try {
            const response = await axios.get("/application")
            // console.log(response)
            setApplications(response.data.applications)
        } catch (error) {
            console.log(error)
        }
    }

    const handleAction = async (value, id) => {
        // console.log(value)
        try {
            const response = await axios.patch(`/application/${id}/status`, {status: value})
            // console.log(response)
            value == "approved" ? toast.success(response.data.message+"!") : toast.error(response.data.message+".")
            await fetchApplications()   
        } catch (error) {
            console.log(error)
        }     
    }

    useEffect(() => {
        // eslint-disable-next-line react-hooks/set-state-in-effect
        fetchApplications()
    },[])

    return(<div className="table-wrapper-2">
            <table>
                <tr>
                    <th><div className="th-content"><BadgeIcon/>Username</div></th>
                    <th><div className="th-content"><MailIcon/>Email</div></th>
                    <th><div className="th-content"><LocalPhoneIcon/>Phone</div></th>
                    <th><div className="th-content"><LocalOffer/>Animal Name</div></th>
                    <th><div className="th-content"><Category/>Animal Type</div></th>
                    <th><div className="th-content"><Pets/>Breed</div></th>
                    <th><div className="th-content"><AccessTime/>Age</div></th>
                    <th><div className="th-content"><Wc/>Sex</div></th>
                    <th><div className="th-content"><LocationOn/>Location</div></th>
                    <th><div className="th-content"><MessageIcon/>Message</div></th>
                    <th><div className="th-content"><FactCheckIcon/>Status</div></th>
                    <th><div className="th-content"><EventIcon/>Submitted On</div></th>
                    <th><div className="th-content"><DrawIcon/>Actions</div></th>
                </tr>
                {contents}
            </table>
    </div>)
}

export default AdminApplications 
