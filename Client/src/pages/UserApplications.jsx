import Introduction from "../components/Introduction"
import { useUser } from "../utils/contexts/userContext"
import { toast } from "react-toastify"
import { useNavigate } from "react-router-dom"
import { useEffect, useState } from "react"
import axios from "../utils/axios"
import "../styling/adminTable.css"
import Chip from "@mui/material/Chip";
import { LocalOffer, AccessTime, Pets, Wc, LocationOn, Category} from "@mui/icons-material";
import MessageIcon from '@mui/icons-material/Message';
import FactCheckIcon from '@mui/icons-material/FactCheck';
import EventIcon from '@mui/icons-material/Event';

const UserApplication = () => {
    const {isLoggedIn} = useUser()
    const navigate = useNavigate()
    const [applications, setApplications] = useState([])

    useEffect(()=> {
        if(!isLoggedIn)
        {
            toast.info("Please Login to view your applications.")
            navigate("/login")
        }
    }, [isLoggedIn])

    const color = { "approved": "success", "rejected": "error", "pending": "default"}

    const contents = applications.map((application) => {
        return(<tr key={application._id}>
            <td>{application.animalName}</td>
            <td>{application.animalType}</td>
            <td>{application.breed}</td>
            <td>{application.age}</td>
            <td>{application.sex}</td>
            <td>{application.location}</td>
            <td>{application.message}</td>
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
        </tr>)
    })

    const fetchApplications = async () => {
        try {
            const response = await axios.get("/application/me")
            console.log(response)
            setApplications(response.data.applications)
        } catch (error) {
            console.log(error)
        }
    }

    useEffect(() => {
        // eslint-disable-next-line react-hooks/set-state-in-effect
        fetchApplications()
    },[])

    return(<>
        <Introduction heading="Your Meet-and-Greet Requests" 
         subHeading="See all the adorable friends you’ve asked to visit and check what stage their tail-wagging approval is in."/>
            <div className="table-wrapper" style={{marginLeft: "30px", width: "fit-content"}}>
            <table>
                <tr>
                    <th><div className="th-content"><LocalOffer/>Name</div></th>
                    <th><div className="th-content"><Category/>Animal Type</div></th>
                    <th><div className="th-content"><Pets/>Breed</div></th>
                    <th><div className="th-content"><AccessTime/>Age</div></th>
                    <th><div className="th-content"><Wc/>Sex</div></th>
                    <th><div className="th-content"><LocationOn/>Location</div></th>
                    <th><div className="th-content"><MessageIcon/>Message</div></th>
                    <th><div className="th-content"><FactCheckIcon/>Status</div></th>
                    <th><div className="th-content"><EventIcon/>Submitted On</div></th>
                </tr>
                {contents}
            </table>
        </div>
    </>)
}

export default UserApplication