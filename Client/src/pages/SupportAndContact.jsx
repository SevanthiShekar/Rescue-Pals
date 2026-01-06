import Introduction from "../components/Introduction"
import SectionHeading from "../components/SectionHeading"
import Button from "../components/Button"
import "../styling/supportandcontact.css"
import landf from "../assets/Images/about&contact/l&f.jpg"
import { useState } from "react"

const SupportAndContact = () => {
    const [contact, setContact] = useState({
        username: "",
        email: "",
        topic: "",
        message:""
    })

    const handleInputChange = (event) =>{
        let name = event.target.name
        let value = event.target.value
        setContact({
            ...contact, [name]:value
        })
    }

    const handleSubmit = (event) => {
        event.preventDefault()
        console.log(contact)
    }
    return(<>
        <Introduction heading="Need Help? We’re Here for You." 
                      subHeading="Whether you're looking to adopt, volunteer, donate, or just ask a question — we’re always happy to help."/>

        <section className="sec-1">
            <div>
                <SectionHeading title="Send Us a Message"/>
                <form onSubmit={handleSubmit}>
                    <label htmlFor="name">Name</label>
                    <input id="name" type="text" placeholder="Full Name" 
                        maxLength={255} minLength={3} required autoComplete="off"
                        name="username" value={contact.username} onChange={handleInputChange}/>

                    <label htmlFor="email">Email</label>
                    <input id="email" type="email" placeholder="happytails@gmail.com" 
                        maxLength={255} minLength={3} required autoComplete="off"
                        name="email" value={contact.email} onChange={handleInputChange}/>

                    <label htmlFor="topic">Topic</label>
                    <select id="topic" name="topic" value={contact.topic} onChange={handleInputChange}>
                        <option value="Adoption Question">Adoption Question</option>
                        <option value="Volunteer Inquiry">Volunteer Inquiry</option>
                        <option value="Donation Help">Donation Help</option>
                        <option value="Report a Concern">Report a Concern</option>
                        <option value="General Question">General Question</option>
                    </select>

                    <label htmlFor="message">Message</label>
                    <textarea id="message" maxLength={300} placeholder="Max: 300 characters" required
                            name="message" value={contact.message} onChange={handleInputChange}/>

                    <Button title="Send Message" color="#D2607C"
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
    </>)
}

export default SupportAndContact