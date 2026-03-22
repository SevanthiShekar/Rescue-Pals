const mongoose = require("mongoose")

const fishSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    age: {
        type: String, //since it's 1 'year', 2 'months' etc
        required: true
    },
    species: {
        type: String,
        required: true
    },
    location : {
        type: String,
        required: true
    },
    story : {
        type: String,
        required: true
    },
    personality : {
        type: [String],
        required: true
    },
    images: {
        type: [String]
    }
})

const Fish = new mongoose.model('Fish', fishSchema)
module.exports = Fish