const Subscriber = require("../models/subscriber")

const addSubscriber = async (req, res, next) => {
    try {
        const subscriber = await Subscriber.create(req.body)
        if(!subscriber)
        {
            const error = new Error("Could not subscribe")
            error.statusCode = 400
            throw error
        }
        return res.status(201).json({message: "Subscribed Succesfully"})
    } catch (error) {
        console.log(error)
        next(error)
    }
}

module.exports = {addSubscriber}