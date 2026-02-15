import Introduction from "../components/Introduction"
import SectionHeading from "../components/SectionHeading"
import MemberCard from "../components/MemberCard"
import "../styling/about.css"
import img1 from "../assets/Images/about&contact/mission.webp"
import img2 from "../assets/Images/about&contact/mission2.jpg"
import img3 from "../assets/Images/about&contact/mission3.jpeg"
import img4 from "../assets/Images/about&contact/mission4.webp"
import mem1 from "../assets/Images/about&contact/member1.jpg"
import mem2 from "../assets/Images/about&contact/member2.jpg"
import mem3 from "../assets/Images/about&contact/member3.jpg"
import mem4 from "../assets/Images/about&contact/member4.jpg"
import mem5 from "../assets/Images/about&contact/member5.jpg"
import mem6 from "../assets/Images/about&contact/member6.png"
import PrimaryLink from "../components/PrimaryLink"

const About = () => {
    return(<>
        <Introduction heading="Who We Are" 
                      subHeading="Pawssionately helping pets find their forever homes."/>

        <div>
            <div className="section-1">
                <div className="mission_story">
                    <div>
                        <SectionHeading title="Our Mission"/>
                        <p>
                            Rescue Pals connects loving animals with loving homes, because every pet deserves a second chance. <br></br>
                            Our team rescues, rehabilitates, and re-homes pets in need, one wag, purr, and cuddle at a time. We don’t just find homes, we build families. 
                        </p>
                    </div>
                    <div>
                        <SectionHeading title="Our Story"/>
                        <dl>
                            <dt>🐾  2018 – A Rescue That Sparked a Mission</dt>
                            <dd>One stray pup, Max, found safety and love, inspiring the birth of Rescue Pals.</dd>

                            <dt>🤝  2019 – Community Comes Together</dt>
                            <dd>A few foster homes turned into a passionate rescue network fueled by love and teamwork.</dd>

                            <dt>🏡  2021 – 500+ Adoptions</dt>
                            <dd>We celebrated hundreds of happy matches and growing partnerships with vets and shelters.</dd>

                            <dt>💚  Today – Still Going Strong</dt>
                            <dd>With 1,200+ rescues and counting, we’re building families and changing lives, one paw at a time.</dd>
                        </dl>
                    </div>
                </div>
                <div className="photo-collage">
                    <img src={img3} alt="collage image 1"></img>
                    <img src={img2} alt="collage image 2"></img>
                    <img src={img1} alt="collage image 3"></img>
                    <img src={img4} alt="collage image 4"></img>
                </div>
            </div>    
        </div>

        <div className="section-2">
            <SectionHeading title="Our Team"/>
            <div className="container">
                <MemberCard img={mem1} name="Sarah" position="Founder & Lead Rescuer"
                        description="Started it all with one dog and a big dream. Still happiest covered in fur and giving second chances."/>

                <MemberCard img={mem5} name="Jason" position="Adoption Coordinator"
                        description="Matchmaker for pets and people. Loves giant dogs with even bigger hearts."/>

                <MemberCard img={mem3} name="Nina" position="Volunteer Manager" 
                    description="Keeps our volunteer team running strong. Fostered 30+ pets (and kept 3!)."/>

                <MemberCard img={mem4} name="Dr.Liam" position="Vet Partner"
                    description="Cares for every paw we rescue. Soft spot for shy cats and silly puppies."/>

                <MemberCard img={mem2} name="Maya" position="Social Media & Storyteller"
                    description="Spreads rescue joy online. Believes every paw has a story worth sharing."/>

                <div className="join-card">
                    <img src={mem6} alt="Join Us Image"/>
                    <div className="join-info">
                        <h1>Want to Join the Pack?</h1>
                        <p>We’re always looking for kind-hearted humans to foster, volunteer, or help behind the scenes.</p>
                        <PrimaryLink url="/support&contact" text="Join Us" color="#49926F"/>
                    </div>
                </div>   
            </div>
        </div>

        <div className="section-3">
            <SectionHeading title="A Friendly Note"/>
            <p>At Rescue Pals, we stand by the care and behavior of every animal we re-home.
               If you have concerns about allergies or health considerations, we kindly recommend consulting with your doctor before adopting or visiting our shelter.
               <br></br>Read our <strong style={{color: "#49926F"}}>Privacy Policy</strong> for more information.
            </p>
        </div>

    </>)
}

export default About