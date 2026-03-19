import { useEffect, useState } from "react"
import BadgeIcon from '@mui/icons-material/Badge';
import MailIcon from '@mui/icons-material/Mail';
import LocalPhoneIcon from '@mui/icons-material/LocalPhone';
import DrawIcon from '@mui/icons-material/Draw';
import axios from "../utils/axios"
import "../styling/adminTable.css"

const AdminUsers = () => {

    const [users, setUsers] = useState([])

    const contents = users.map((user) => {
        return(<tr key={user._id}>
            <td>{user.username}</td>
            <td>{user.email}</td>
            <td>+91-{user.phone}</td>
        </tr>)
    })
    const fetchUsers = async () => {
        try {
            const response = await axios.get("/admin/users")
            // console.log(response.data.users)
            setUsers(response.data.users)
        } catch (error) {
            console.log(error)
        }
    }

    useEffect(()=> {
        // eslint-disable-next-line react-hooks/set-state-in-effect
        fetchUsers()
    },[])

    return(<div className="table-wrapper">
        <table>
            <tr>
                <th><div className="th-content"><BadgeIcon/>Username</div></th>
                <th><div className="th-content"><MailIcon/>Email</div></th>
                <th><div className="th-content"><LocalPhoneIcon/>Phone</div></th>
                <th><div className="th-content"><DrawIcon/>Actions</div></th>
            </tr>
            {contents}
        </table>
    </div>)
}

export default AdminUsers