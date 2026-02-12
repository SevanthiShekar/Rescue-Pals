const animalCollections = require("../models/adoption/cat_dog_rabbit")
const Bird = require("../models/adoption/bird")
const Fish = require("../models/adoption/fish")

const getAnimalData = (type) => {
        return async (req, res, next) => {
        try {
            let collection;
            switch(type)
            {
                case 'heros':
                    collection = animalCollections.Hero
                    break
                case 'cats':
                    collection = animalCollections.Cat
                    break
                case 'dogs':
                    collection = animalCollections.Dog
                    break
                case 'rabbits':
                    collection = animalCollections.Rabbit
                    break
                case 'birds':
                    collection = Bird
                    break
                case 'fish':
                    collection = Fish
                    break
                default:
                    const error = new Error(`Couldn't Find Collection`)
                    error.statusCode = 500
                    throw error
            }

            // const data = await collection.findOne({});
            // console.log(req.params.id)
            
            let data = req.params.id ? 
            await collection.findOne({_id: req.params.id}) :
            await collection.find({}, {name: 1, age: 1, breed:1, sex: 1, species: 1, 
                                        personality: 1, location: 1, images: 1})

            if(req.query.limit)
            {
                data = await collection.find({}, {name: 1, age: 1, breed:1, sex: 1, species: 1, 
                                        personality: 1, location: 1, images: 1})
                                        .limit(Number(req.query.limit))
            }

            if(!data || data.length === 0)
            {
                const error = new Error(`No Data Found`)
                error.statusCode = 404
                throw error
            }
            // console.log(data)
            res.status(200).json({data})
            
        } catch (error) {
            console.error(error)
            next(error)
        }
    }
}

module.exports = getAnimalData