import { useParams } from "react-router-dom"
import axios from "../utils/axios"
import { useEffect, useState } from "react"
import Introduction from "../components/Introduction"
import AdoptionCard from "../components/AdoptionCard"
import BackdropContent from "../components/BackdropContent"
import Backdrop from "@mui/material/Backdrop"

const DisplayAll = () => {

    const {type} = useParams()
    // console.log(type)
    const [data, setData] = useState([])
    const [isLoading, setIsLoading] = useState(false)

    const headings = {
        heros: {
            heading: "Meet the Heroes with Paws!",
            subHeading:
            "Brave, devoted, and big-hearted, these incredible companions have served with honor and are ready for a peaceful forever home."
        },
        cats: {
            heading: "Meet the Cats of Catropolis!",
            subHeading:
            "Cuddly, quirky, curious, our cats are as unique as you are. Ready to meet your match?"
        },
        dogs: {
            heading: "Meet the Dogs of Dogsville!",
            subHeading:
            "Loyal, playful, and always ready for an adventure, these good pups are waiting to be your forever sidekick."
        },
        rabbits: {
            heading: "Meet the Bunnies of Hopshire!",
            subHeading:
            "Gentle, curious, and irresistibly fluffy, these little hoppers are ready to bounce into your heart."
        },
        birds: {
            heading: "Meet the Birds of Beaktown!",
            subHeading:
            "Chirpy, colorful, and full of personality, let one of these feathered friends brighten your world."
        },
        fish: {
            heading: "Meet the Fish of Coral Cove!",
            subHeading:
            "Calm, graceful, and quietly mesmerizing, discover the peaceful companions waiting to make a splash in your space."
        }
    }

    const { heading, subHeading } = headings[type] || {}

    const fetchAll = async () => {
        try {
            setIsLoading(true)
            const response = await axios.get(`/adoption/${type}`)
            // console.log("All: ",response)
            setData(response.data.data)
        } catch (error) {
            console.log(error)
        }
        finally{setIsLoading(false)}
    }

    useEffect(() => {
        // eslint-disable-next-line react-hooks/set-state-in-effect
        fetchAll()
    }, [])

    return(<>
        <Backdrop
            sx={(theme) => ({ backgroundColor: '#e7e7e792', zIndex: theme.zIndex.drawer + 1 })}
            open={isLoading}>
            <BackdropContent title={`Loading ${type}`}/>
        </Backdrop>
        <Introduction heading={heading} subHeading={subHeading}/>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 275px)", gridGap: "20px", margin: "20px 50px"}}>
            {data.map((d) => <AdoptionCard details={d} type={type} key={d._id?.toString()}/>)}
        </div>
    </>)
}

export default DisplayAll