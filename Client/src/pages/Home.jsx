import PrimaryLink from "../components/PrimaryLink"
import "../styling/home.css"
import gif from "../assets/Gifs/banner.gif"
import bird from "../assets/Gifs/bird.gif"
import cat from "../assets/Gifs/cat.gif"
import dog from "../assets/Gifs/dog.gif"
import fish from "../assets/Gifs/fish.gif"
import rabbit from "../assets/Gifs/rabbit.gif"
import comp1 from "../assets/Images/companies/comp1.png"
import comp2 from "../assets/Images/companies/comp2.png"
import comp3 from "../assets/Images/companies/comp3.png"
import comp4 from "../assets/Images/companies/comp4.png"
import comp5 from "../assets/Images/companies/comp5.png"
import comp6 from "../assets/Images/companies/comp6.png"
import comp7 from "../assets/Images/companies/comp7.png"
import SearchIcon from '@mui/icons-material/Search'
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutline'
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder'
import EditDocumentIcon from '@mui/icons-material/EditDocument'
import HomeIcon from '@mui/icons-material/Home'
import test1 from "../assets/Images/testimonial1.jpg"
import test2 from "../assets/Images/testimonial2.jpg"
import test3 from "../assets/Images/testimonial3.jpg"
import test4 from "../assets/Images/testimonial4.jpg"
import test5 from "../assets/Images/testimonial5.jpg"
import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination, Autoplay } from 'swiper/modules';
import { Link } from "react-router-dom"
import { useRef } from "react"

const Home = () => {
    const info = [{gif: cat, name:"CATS", link: "cats"}, 
                  {gif: dog, name:"DOGS", link: "dogs"}, 
                  {gif: bird, name: "BIRDS", link: "birds"},
                  {gif: fish, name:"FISHES", link: "fish"},
                  {gif: rabbit, name:"RABBITS", link: "rabbits"}]

    const petsRef = useRef(null)

    const handleScroll = () => {
        petsRef.current.scrollIntoView({
        behavior: "smooth",
        block: "start"
        });
    };

    const cards = info.map( (i) => {
        return(
        <div key={i.name} className="pet-card">
            <Link to={`/adoption/${i.link}`} className="link">
                <img src={i.gif}></img>
                <h1>{i.name}</h1>
            </Link>
        </div>
        )
    })

    const testimonials = [
    {
        id: 1,
        title: "The Best Decision We Ever Made!",
        name: "Emily R.",
        summary: "Emily & Max",
        message:
        "When we met Max, a sweet Labrador mix, at Rescue Pals, we instantly knew he was the one. Although shy at first, he blossomed into the most loving companion. Our home is now filled with tail wags and endless cuddles. Thank you, Rescue Pals, for bringing Max into our lives!",
        img: test1
    },
    {
        id:2,
        title: "A Perfect Match for Our Family",
        name: "Daniel & Priya",
        summary: "Daniel, Priya & Luna",
        message:
        "Rescue Pals made the adoption process smooth and reassuring. Luna fit into our family from day one, and watching her grow more confident every week has been incredibly rewarding. We couldn’t imagine our lives without her now.",
        img: test2
    },
    {
        id: 3,
        title: "From Shelter to Forever Home",
        name: "Sophia K.",
        summary: "Sophia & Oliver",
        message:
        "Adopting Oliver through Rescue Pals was a life-changing experience. He came into my life when I needed him most, and his playful energy and loyalty bring joy to every single day. I’m so grateful for the care Rescue Pals gives to every animal.",
        img: test3
    },
    {
    id: 4,
    title: "Clear, Honest, and Supportive",
    name: "Arjun P.",
    summary: "Arjun & Rocky",
    message: "What stood out to me about Rescue Pals was the transparency. They were upfront about Rocky’s needs, habits, and training level, which made the transition smooth. The process was well-organized and stress-free.",
    img: test4
    },
    {
    id: 5,
    title: "A Thoughtful Adoption Process",
    name: "Meera S.",
    summary: "Meera & Coco",
    message: "Rescue Pals doesn’t rush adoptions, and that made all the difference. They took time to understand my lifestyle before suggesting Coco. It felt responsible, ethical, and genuinely focused on long-term happiness.",
    img: test5
    }
    ];

    return(<>
        <div className="hero-section">
            <div className="banner-info">
                <h1>Find your PURRFECT match!</h1>
                <p>Our PawPals can become your next Pawsible family member. </p>
                <div onClick={handleScroll}>
                    <PrimaryLink text="View Adoptable Pets" color="#D2607C"/>
                </div>
            </div>
            <img src={gif}/>
        </div>

        <div className="pets" ref={petsRef}>
            <h1>Start Your Adoption Journey</h1>
            <div className="pet-cards">
                {cards}
            </div>
        </div>

        <div className="companies">
            <h1>Partnered Companies</h1>
            <div className="logos">
                <div className="logo-group">
                    <img src={comp1} alt="Company Image"></img>
                    <img src={comp2} alt="Company Image"></img>
                    <img src={comp3} alt="Company Image"></img>
                    <img src={comp4} alt="Company Image"></img>
                    <img src={comp5} alt="Company Image"></img>
                    <img src={comp6} alt="Company Image"></img>
                    <img src={comp7} alt="Company Image"></img>
                </div>
                <div aria-hidden className="logo-group">
                    <img src={comp1} alt="Company Image"></img>
                    <img src={comp2} alt="Company Image"></img>
                    <img src={comp3} alt="Company Image"></img>
                    <img src={comp4} alt="Company Image"></img>
                    <img src={comp5} alt="Company Image"></img>
                    <img src={comp6} alt="Company Image"></img>
                    <img src={comp7} alt="Company Image"></img>
                </div>
            </div>
        </div>

        <div className="adoption-process">
            <h1>The Adoption Process</h1>
            <div className="timeline">
                <div className="line"></div>
                <div className="step fadeUp">
                    <SearchIcon/> <h1>Browse Pets</h1>
                </div>
                <div className="step fadeUp">
                    <CheckCircleOutlineIcon/> <h1>Book A Visit</h1>
                </div>
                <div className="step fadeUp">
                    <FavoriteBorderIcon/> <h1>Meet and Greet</h1>
                </div>
                <div className="step fadeUp">
                    <EditDocumentIcon/> <h1>Complete Paperwork</h1>
                </div>
                <div className="step fadeUp">
                    <HomeIcon/> <h1>Take Home</h1>
                </div>
            </div>
        </div>

        <div className="testimnoials">
            <h1>Happy Tails (Testimonials)</h1>
            <Swiper
            className="testimonial-swiper"
            modules={[Pagination, Autoplay]}
            slidesPerView={1}
            spaceBetween={30}
            loop={true}
            loopAdditionalSlides={1}
            speed={1000}
            pagination={{ clickable: true }}
            autoplay={{ delay: 8000 }}
            >
                {testimonials.map ((test) => {
                    return(
                        <SwiperSlide key={test.id}>
                        <div className="test-card">
                            <h1>"{test.title}" - {test.summary}</h1>
                            <div className="test-img_info">
                                <img src={test.img} alt="Testimonial Image"/>
                                <div className="test-info">
                                    <p>{test.message}</p>
                                    <p>- {test.name}</p>
                                </div>
                            </div>
                        </div>
                        </SwiperSlide>
                    )})
                }
            </Swiper>
        </div>
    </>)
}

export default Home