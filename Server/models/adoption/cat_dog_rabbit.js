const mongoose = require("mongoose")

const animalSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    age: {
        type: String, //since it's 1 'year', 2 'months' etc
        required: true
    },
    weight: {
        type: Number,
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
    neutered: {
        type: Boolean,
        default: false,
        required: true
    },
    vaccination: {
        vaccinated: { type: Boolean, required: true },
        clinic: { type: String }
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
    fostered: {
        is_fostered: { type: Boolean, required: true },
        notes: { type: String }
    },
    special_needs: {
        has_special_needs: { type: Boolean, required: true },
        notes: { type: String }
    },
    returned: {
        was_returned: { type: Boolean, required: true },
        reason: { type: String }
    },
    images: {
        type: [String]
    }
})

const Hero = new mongoose.model('Hero', animalSchema)
const Cat = new mongoose.model('Cat', animalSchema)
const Dog = new mongoose.model('Dog', animalSchema)
const Rabbit = new mongoose.model('Rabbit', animalSchema)
module.exports = { Hero, Cat, Dog, Rabbit }