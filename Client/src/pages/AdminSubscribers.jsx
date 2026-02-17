import { useEffect, useState } from "react"
import MailIcon from '@mui/icons-material/Mail';
import axios from "../utils/axios"
import "../styling/adminTable.css"

const AdminSubscribers = () => {
const [subscribers, setSubscribers] = useState([])

    const contents = subscribers.map((subscriber) => {
        return(<tr key={subscriber._id}>
            <td>{subscriber.email}</td>
        </tr>)
    })
    
    const fetchSubscribers = async () => {
        try {
            const response = await axios.get("/admin/subscribers")
            // console.log(response.data)
            setSubscribers(response.data.subscribers)
        } catch (error) {
            console.log(error)
        }
    }

    useEffect(()=> {
        // eslint-disable-next-line react-hooks/set-state-in-effect
        fetchSubscribers()
    },[])

    return(<div className="table-wrapper">
        <table>
            <tr>
                <th><div className="th-content"><MailIcon/>Email</div></th>
            </tr>
            {contents}
        </table>
    </div>)
}

export default AdminSubscribers 
