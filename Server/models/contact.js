const mongoose = require("mongoose")

const contactSchema = new mongoose.Schema({
    username: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true
    },
    topic: {
        type: String,
        required: true
    },
    message:{
        type: String,
        reuired: true
    }
})

const contact = new mongoose.model('Contact', contactSchema)
module.exports = contact