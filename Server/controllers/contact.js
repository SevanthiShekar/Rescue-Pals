const Contact = require("../models/contact")

const contact = async (req, res, next) => {
    try {
        const contact = await Contact.create(req.body)
        if(!contact)
        {
            const error = new Error("Could not submit request")
            error.statusCode = 400
            throw error
        }
        return res.status(201).json({message: "Request Submitted Succesfully"})
    } catch (error) {
        console.log(error)
        next(error)
    }
}

module.exports = contact