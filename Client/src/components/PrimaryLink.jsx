import ArrowRightIcon from '@mui/icons-material/ArrowRight';
import { Link } from 'react-router-dom';
import "../styling/primaryLink.css";

const PrimaryLink = ({url="",  text="", color=""}) => {
    return(
        <div className='primary-link' style={{color: color}}>
            <Link to={`https://rescue-pals-sevanthishekar.vercel.app${url}`} className='link-text' style={{color: color}}>{text}</Link>
            <ArrowRightIcon fontSize='large'/>
        </div>
    )
}

export default PrimaryLink