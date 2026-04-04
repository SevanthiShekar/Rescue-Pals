import marker from "../assets/Images/marker.png"
import "../styling/section-heading.css"

const SectionHeading = ({title=""}) => {
    return(<>
        <div className="sec-heading">
            <img src={marker} alt="marker" className="marker"/>
            <h1 className="heading">{title}</h1>
        </div>
    </>)
}

export default SectionHeading