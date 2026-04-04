import "../styling/adoption-card.css"
import PrimaryLink from "../components/PrimaryLink"
// import image from "../assets/Images/adoption/nimbus.jpg"

const AdoptionCard = ({details={}, type=""}) => {

    /*
        age: "4 years"
        breed: "Labrador Retriever"
        images: []
        location: "Bangalore"
        name: "Atlas"
        personality: ['calm', 'focused', 'gentle', 'loyal']
        sex: "Male"
        _id: "6988f34e11e7a3a3e1a2a895"
    */

    // const personality = Array.isArray(details.personality)
    // ? details.personality //cause personality is string not array for birds and fish
    // : [details.personality];
    
    return(<div className="adoption-card">
                <img src={`https://rescue-pals-sevanthishekar.vercel.app/uploads/adoption/${type}/${details.images[0]}`} alt="Pet Image"></img>
                <h1>{details.name}</h1>
                <div className="first-line">
                    <p><span>Age: </span>{details.age}</p>
                    {details.species == undefined && <p><span>Sex: </span>{details.sex}</p>}
                </div>
                <p><span>{details.breed == undefined ? "Species" : "Breed"}: </span>{details.breed == undefined ? details.species : details.breed}</p>
                <p><span>Personality: </span>{details.personality.join(", ")}</p>
                <p><span>Location: </span>{details.location}</p>
                <div className="link"><PrimaryLink url={`/adoption/${type}/${details._id}`} text="View Profile" color="#49926F"/></div>
        </div>)
}

export default AdoptionCard