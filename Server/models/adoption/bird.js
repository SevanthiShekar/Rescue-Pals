const mongoose = require("mongoose")

const birdSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    age: {
        type: String, //since it's 1 'year', 2 'months' etc
        required: true
    },
    breed: {
        type: String,
        required: true
    },
    sex: {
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

const Bird = new mongoose.model('Bird', birdSchema)
module.exports = Bird