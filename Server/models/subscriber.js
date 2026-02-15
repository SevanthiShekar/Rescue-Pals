const mongoose = require("mongoose")

const subscriberSchema = new mongoose.Schema({
    email: {
        type: String,
        required: true,
        unique: true
    },
})

const subscriber = new mongoose.model('Subscriber', subscriberSchema)
module.exports = subscriber