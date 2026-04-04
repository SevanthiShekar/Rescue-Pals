import Introduction from "../components/Introduction"
import SectionHeading from "../components/SectionHeading"
import Button from "../components/Button"
import "../styling/supportAndContact.css"
import landf from "../assets/Images/about&contact/l&f.jpg"
import { useEffect, useState } from "react"
import Accordion from '@mui/material/Accordion';
import AccordionSummary from '@mui/material/AccordionSummary';
import AccordionDetails from '@mui/material/AccordionDetails';
import Typography from '@mui/material/Typography';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import { useUser } from "../utils/contexts/userContext"
import axios from "../utils/axios";
import { toast } from "react-toastify"

const SupportAndContact = () => {
    const [contact, setContact] = useState({
        username: "",
        email: "",
        topic: "Adoption Question",
        message: ""
    })
    const [submitting, setSubmitting] = useState(false)

    const {isLoggedIn, user} = useUser()

    useEffect(() => {
    if (isLoggedIn && user) {
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setContact(prev => ({
        ...prev, //this is cause the previous method was causing errors for topic: Adoption Question
        username: user.username,
        email: user.email
        }));
    }
    }, [isLoggedIn, user]);
    
    const handleInputChange = (event) =>{
        let name = event.target.name
        let value = event.target.value
        setContact({
            ...contact, [name]:value
        })
    }

    const handleSubmit = async (event) => {
        event.preventDefault()
        // console.log(contact)
        try {
            setSubmitting(true)
            const response = await axios.post("/contact", contact)
            // console.log("Response: ",response)
            isLoggedIn && user?
            setContact({ username: user.username, email: user.email, topic: "Adoption Question", message: ""}) :
            setContact({username: "", email: "", topic: "Adoption Question", message: ""})
            toast.success(<div>
                <div>{response.data.message}!</div>
                <small>We'll contact you shortly.</small>
            </div>)
        } catch (error) {
            console.log(error)
            toast.error(
                error.response?.data?.message || "Submission failed"
            );
        }
        finally{setSubmitting(false)}
    }

    const faqs1 = [
    // Adoption Questions
    {
        question: "How do I adopt a pet from Rescue Pals?",
        answer: "Browse our available pets on the website and fill out the adoption form for your chosen animal. Our team will review your application and contact you for the next steps."
    },
    {
        question: "What are the requirements for adopting a pet?",
        answer: "Adopters must be at least 18 years old and provide a valid ID, proof of residence, and a safe home environment. Specific requirements may vary depending on the type of pet."
    },
    {
        question: "Is there an adoption fee?",
        answer: "Yes, adoption fees help cover medical care, vaccinations, and shelter costs. Fees vary depending on the animal."
    },

    // Volunteer Inquiries
    {
        question: "How can I become a volunteer?",
        answer: "Fill out our volunteer form on the website, and our team will contact you with available opportunities that match your skills and availability."
    },

    // Donation / Fundraising Help
    {
        question: "How can I make a donation?",
        answer: "Donations can be made online via our secure payment portal, or in-person at our shelter. Every contribution helps us care for animals in need."
    },
    ];

    const faqs2 = [
    {
        question: "Can I donate items instead of money?",
        answer: "Absolutely! We accept supplies such as pet food, toys, blankets, and cleaning products. Please check our website for a full list of needed items."
    },

    // Reporting a Concern
    {
        question: "How do I report an animal in need or a concern?",
        answer: "Use our 'Report a Concern' form on the website, providing as much detail as possible. Our team will review the report and take appropriate action."
    },

    // Partner Products / Shop
    {
        question: "How can I purchase partner products?",
        answer: "Visit our products section, select the items you want, and follow the checkout process. We support multiple payment methods for your convenience."
    },
    {
        question: "Do purchases support the rescue?",
        answer: "Yes! A portion of every purchase goes directly to supporting our animals and programs."
    }
    ]

    const accordian1 = faqs1.map((faq) => {
    return (
        <div className="accordian">
            <Accordion key={faq.question}>
            <AccordionSummary
                expandIcon={<ExpandMoreIcon />}
                aria-controls="panel1-content"
                id="panel1-header"
            >
                <Typography component="span">{faq.question}</Typography>
            </AccordionSummary>
            <AccordionDetails>{faq.answer}</AccordionDetails>
            </Accordion>
        </div>
    )
    })

    const accordian2 = faqs2.map((faq) => {
    return (
        <div className="accordian">
            <Accordion key={faq.question}>
            <AccordionSummary
                expandIcon={<ExpandMoreIcon />}
                aria-controls="panel1-content"
                id="panel1-header"
            >
                <Typography component="span">{faq.question}</Typography>
            </AccordionSummary>
            <AccordionDetails>{faq.answer}</AccordionDetails>
            </Accordion>
        </div>
    )
    })

    return(<>
        <Introduction heading="Need Help? We’re Here for You." 
                      subHeading="Whether you're looking to adopt, volunteer, donate, or just ask a question, we’re always happy to help."/>

        <section className="sec-1">
            <div>
                <SectionHeading title="Send Us a Message"/>
                <form onSubmit={handleSubmit} className="contact-form">
                    <label htmlFor="name">Name</label>
                    <input id="name" type="text" placeholder="Full Name" disabled={isLoggedIn}
                        maxLength={255} minLength={3} required autoComplete="off"
                        name="username" value={contact.username} onChange={handleInputChange}/>

                    <label htmlFor="email">Email</label>
                    <input id="email" type="email" placeholder="happytails@gmail.com" 
                        maxLength={255} minLength={3} required autoComplete="off" disabled={isLoggedIn}
                        name="email" value={contact.email} onChange={handleInputChange}/>

                    <label htmlFor="topic">Topic</label>
                    <select id="topic" name="topic" value={contact.topic} onChange={handleInputChange}>
                        <option value="Adoption Question">Adoption Question</option>
                        <option value="Volunteer Inquiry">Volunteer Inquiry</option>
                        <option value="Donation Help">Donation Help</option>
                        <option value="Report a Concern">Report a Concern</option>
                        <option value="General Question">General Question</option>
                        <option value="General Visit">General Visit</option>
                    </select>

                    <label htmlFor="message">Message</label>
                    <textarea id="message" maxLength={300} placeholder="Max: 300 characters" required
                            name="message" value={contact.message} onChange={handleInputChange}/>

                    <Button title={submitting? "SUBMITTING...": "SEND MESSAGE"} color="#D2607C"
                            style={{width: "150px"}}/>
                    <p>We usually reply within 1–2 business days.</p>
                </form>
            </div>
            <div className="landf">
                <div className="landf-info">
                    <h1>LOST and FOUND!</h1>
                    <p>A tabby cat with collar was found near the signal at Brigade Rd.
                    Please contact <span>(123) 456-7890</span> or mail <span><a href="mailto:hello@rescusepals.org">hello@rescusepals.org</a></span></p>
                </div>
                <img src={landf} alt="lost and found announcement"/>
            </div>
        </section>

        <section>
            <SectionHeading title="FAQs"/>
            <div className="accordians">
                <div>{accordian1}</div>
                <div>{accordian2}</div>
            </div>
        </section> 

        <section>
            <SectionHeading title="Visit or Contact Us"/>
            <div className="location">
                <div>
                    <h1>Rescue Pals Shelter</h1>
                    <p>123 Pawprint Lane, Tailtown, CA 90210</p>
                    <p>Open: <span style={{color: "black"}}>Mon–Sat, 10 AM – 5 PM</span></p>
                    <p>Phone: <span style={{color: "black"}}>(123) 456-7890</span></p>
                    <p>Mail: <span><a href="mailto:hello@rescusepals.org">hello@rescusepals.org</a></span></p>
                </div>
                <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d971.8466930711676!2d77.55407146951835!3d13.011024305881444!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bae3d4b805e4167%3A0xa4c255e80b7e5464!2sOrion%20Mall!5e0!3m2!1sen!2sin!4v1767708823805!5m2!1sen!2sin" 
                 loading="lazy" allowFullScreen referrerPolicy="no-referrer-when-downgrade"></iframe>
            </div>
        </section>
    </>)
}

export default SupportAndContact