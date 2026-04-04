import step1 from "../assets/Images/Step1.png"
import step2 from "../assets/Images/Step2.png"
import "../styling/backdrop-content.css"

const BackdropContent = ({title=""}) => {
    return(<div className="backdrop-content">
        <div className="footsteps">
            <img src={step1} className="step1"/>
            <img src={step2} className="step2"/>
        </div>
        <h1>{title}</h1>
        <p>Please wait as this might take a few seconds...</p>
    </div>)
}

export default BackdropContent