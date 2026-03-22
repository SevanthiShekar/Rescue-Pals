const Cat_Dog_Rabbit = require("../models/adoption/cat_dog_rabbit")
const Bird = require("../models/adoption/bird")
const Fish = require("../models/adoption/fish")

const getCollection = (type) => {
    switch(type)
    {
        case 'heros': return Cat_Dog_Rabbit.Hero
        case 'cats': return Cat_Dog_Rabbit.Cat
        case 'dogs': return Cat_Dog_Rabbit.Dog
        case 'rabbits': return Cat_Dog_Rabbit.Rabbit
        case 'birds': return Bird
        case 'fish': return Fish
        default:
            const error = new Error("Invalid animal type")
            error.statusCode = 400
            throw error
    }
}

module.exports = getCollection