import "../styling/membercard.css"

const MemberCard = ({img="", name= "", position="", description=""}) => {
    return(
        <div className="member-card">
            <img src={img} alt="member image"/>
            <div className="member-info">
                <h1>{name}</h1>
                <p>{position}</p>
                <p>{description}</p>
            </div>
        </div>
    )
}

export default MemberCard