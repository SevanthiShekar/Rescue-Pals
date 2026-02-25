import banner from "../assets/Images/adoption/banner.jpg"
import "../styling/adoption.css"
import Button from "../components/Button"
import SectionHeading from "../components/SectionHeading"
import { useEffect, useRef, useState } from "react"
import axios from "../utils/axios"
import AdoptionCard from "../components/AdoptionCard"
import { Link } from "react-router-dom"
import CircularProgress from '@mui/material/CircularProgress';

const Adoption = () => {

    const [heros, setHeros] = useState([])
    const [dogs, setDogs] = useState([])
    const [cats, setCats] = useState([])
    const [birds, setBirds] = useState([])
    const [rabbits, setRabbits] = useState([])
    const [fish, setFish] = useState([])
    const [loading, setLoading] = useState(false)

    const petsRef = useRef(null)

    const handleScroll = () => {
        petsRef.current.scrollIntoView({
        behavior: "smooth",
        block: "start"
        });
    };

    const fetchAnimalData = async () => {
        try {
            setLoading(true)
            const response1 = await axios.get("/adoption/heros?limit=4")
            const response2 = await axios.get("/adoption/dogs?limit=4")
            const response3 = await axios.get("/adoption/cats?limit=4")
            const response4 = await axios.get("/adoption/birds?limit=4")
            const response5 = await axios.get("/adoption/rabbits?limit=4")
            const response6 = await axios.get("/adoption/fish?limit=4")
            // console.log(response1)
            // console.log(response2)
            // console.log(response3)
            // console.log(response4)
            // console.log(response5)
            // console.log(response6)
            setHeros(response1.data.data)
            setDogs(response2.data.data)
            setCats(response3.data.data)
            setBirds(response4.data.data)
            setRabbits(response5.data.data)
            setFish(response6.data.data)
        } catch (error) {
            console.log(error)
        }
        finally { setLoading(false) }
    }

    useEffect(() => {
        // eslint-disable-next-line react-hooks/set-state-in-effect
        fetchAnimalData()
    }, [])

    return(
    <>
        <div className="adoption-banner">
            <img src={banner} alt="Adoption Picture"></img>
            <h1>ADOPT A HERO</h1>
            <p>Our retired service animals are ready for their next mission, being your loyal companion. 
                Start their next chapter with love.</p>
            <div className="button" onClick={handleScroll}><Button title="VIEW ADOPTABLE HEROS" color="#D2607C"/></div>
        </div>

        <div className="adoption-text">
            <p>Whether they served in security, therapy, or emotional support, our retired service animals are true heroes. Now they’re searching for loving homes where they can enjoy a well-deserved, peaceful life. 
               Browse all available pets, from service animals to loving companions waiting for a second chance.</p>
        </div>

        <div className="adoption-process">
            <SectionHeading title="Adoption Process"/>
            <ul>
                <li>
                    <span>1. Browse Our Heroes</span><br></br>
                    <span>Explore our list of available service animals, cats, dogs, and small pets ready for adoption.</span>
                </li>
                <li>
                    <span>2. Book a Visit</span><br></br>
                    <span>Schedule an appointment to visit our facility or meet the animal you're interested in.</span>
                </li>
                <li>
                    <span>3. Meet and Greet</span><br></br>
                    <span>Spend time bonding with your potential new companion to ensure a perfect match.</span>
                </li>
                <li>
                    <span>4. Complete the Paperwork</span><br></br>
                    <span>Our team will guide you through a quick and easy adoption application and approval process.</span>
                </li>
                <li>
                    <span>5. Bring Home Your New Best Friend</span><br></br>
                    <span>Finalize your adoption and welcome your new hero home with open arms!</span>
                </li>
            </ul>
        </div>

        <div className="service-animals-section" ref={petsRef}>
            <SectionHeading title="Ex - Service Dogs and Cats"/>
            { loading ? 
            <div className="loading-text">
                <CircularProgress size="30px" color="success"/>
                <p>Loading Heros...</p>
            </div> : 
            <div>
                <div className="ex-heros">
                    {heros.slice(0,4).map((hero) => <AdoptionCard details={hero} type="heros" key={hero._id?.toString()}/>)}
                </div>
                <Link className="all-button" to="/adoption/heros"><Button title="VIEW ALL HEROS" color="#49926F"/></Link>
            </div>
            }
        </div>

        <div className="cats-section">
            <SectionHeading title="Cats"/>
            { loading ? 
            <div className="loading-text">
                <CircularProgress size="30px" color="success"/>
                <p>Loading Cats...</p>
            </div> : 
            <div>
                <div className="cats">
                    {cats.slice(0,4).map((cat) => <AdoptionCard details={cat} type="cats" key={cat._id?.toString()}/>)}
                </div>
                <Link className="all-button" to="/adoption/cats"><Button title="VIEW ALL CATS" color="#49926F"/></Link>
            </div>
            }
        </div>

        <div className="dogs-section">
            <SectionHeading title="Dogs"/>
            { loading ? 
            <div className="loading-text">
                <CircularProgress size="30px" color="success"/>
                <p>Loading Dogs...</p>
            </div> : 
            <div>
                <div className="dogs">
                    {dogs.slice(0,4).map((dog) => <AdoptionCard details={dog} type="dogs" key={dog._id?.toString()}/>)}
                </div>
                <Link className="all-button" to="/adoption/dogs"><Button title="VIEW ALL DOGS" color="#49926F"/></Link>
            </div>
            }
        </div>

        <div className="rabbits-section">
            <SectionHeading title="Rabbits"/>
            { loading ? 
            <div className="loading-text">
                <CircularProgress size="30px" color="success"/>
                <p>Loading Rabbits...</p>
            </div> : 
            <div>
                <div className="rabbits">
                    {rabbits.slice(0,4).map((rabbit) => <AdoptionCard details={rabbit} type="rabbits" key={rabbit._id?.toString()}/>)}
                </div>
                <Link className="all-button" to="/adoption/rabbits"><Button title="VIEW ALL RABBITS" color="#49926F"/></Link>
            </div>
            }
        </div>

        <div className="birds-section">
            <SectionHeading title="Birds"/>
            { loading ? 
            <div className="loading-text">
                <CircularProgress size="30px" color="success"/>
                <p>Loading Birds...</p>
            </div> :
            <div>
                <div className="birds">
                    {birds.slice(0,4).map((bird) => <AdoptionCard details={bird} type="birds" key={bird._id?.toString()}/>)}
                </div>
                <Link className="all-button" to="/adoption/birds"><Button title="VIEW ALL BIRDS" color="#49926F"/></Link>
            </div>
            }
        </div>

        <div className="fish-section">
            <SectionHeading title="Fish"/>
            { loading ? 
            <div className="loading-text">
                <CircularProgress size="30px" color="success"/>
                <p>Loading Fish...</p>
            </div> :
            <div>
                <div className="fish">
                    {fish.slice(0,4).map((f) => <AdoptionCard details={f} type="fish" key={f._id?.toString()}/>)}
                </div>
                <Link className="all-button" to="/adoption/fish"><Button title="VIEW ALL FISH" color="#49926F"/></Link>
            </div>
            }
        </div>
    </>)
}

export default Adoption