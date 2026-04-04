const User = require("../models/user")
const animalCollections = require("../models/adoption/cat_dog_rabbit")
const Bird = require("../models/adoption/bird")
const Fish = require("../models/adoption/fish")

const getFavourites = async (req, res, next) => {
    try{

    const user = await User.findById({_id: req.user.userId})   
    
            if(!user)
            {
                const error = new Error ('User Not Found')
                error.statusCode = 400
                throw error
            }
    
            const collections = {
                "Dog": animalCollections.Dog, "Cat": animalCollections.Cat, 
                "Bird": Bird, "Rabbit": animalCollections.Rabbit,
                "Fish": Fish, "Hero": animalCollections.Hero
            }
    
            // console.log(user)
            const userFavourites = await Promise.all(user.favourites.map(async (favourite) => {
                const Model = collections[favourite.category]
                const animalData = await Model.findById(favourite.animalId)
                // console.log(animalData)
                if (!animalData) return null //if animal was deleted from DB
                return({
                    animalId: animalData._id,
                    animalName: animalData?.name || "Unknown",
                    category: favourite.category,
                    breed: animalData?.breed || animalData?.species || "N/A",
                    age: animalData?.age || "N/A",
                    sex: animalData?.sex || "N/A",
                    location: animalData.location,
                    image: animalData.images[0]
                })
            }))

            const filteredFavourites = userFavourites.filter(Boolean)
            const formattedUser = {
                _id: user._id,
                name: user.username || "Unknown",
                email: user.email || "N/A",
                phone: user.phone || "N/A",
                favourites: filteredFavourites
            }
    
            res.status(200).json({user: formattedUser})
    
        } catch (error) {
            console.error(error)
            next(error)
        }
}

const addToFavourites = async (req, res, next) => {
    try {
        const user = await User.findByIdAndUpdate(req.user.userId, {
                            $addToSet: { favourites: 
                                                    {animalId: req.body.animalId, 
                                                     category: req.body.category
                                                    }
                                        }
                            }, { new: true })
        if(!user)
        {
            const error = new Error ('Could not add to favourites')
            error.statusCode = 400
            throw error
        }

        res.status(200).json({message: "Added To Favourites"})

    } catch (error) {
        console.log(error)
        next(error)
    }
}

const removeFromFavourites = async (req, res, next) => {
    try {
        //Alright so here you're using pull cause unset is used to remove a field.
        //Here you're removing a value from an array, not an entire field.
        // console.log(req.body)
        const user = await User.findByIdAndUpdate(
            req.user.userId,
            {
            $pull: { favourites: { animalId: req.body.animalId } }
            },
            { new: true }
        );
        // console.log(user)
        if (!user) {
            const error = new Error("Could not remove from favourites");
            error.statusCode = 400;
            throw error;
        }

        res.status(200).json({ message: "Removed From Favourites" });

    } catch (error) {
        console.log(error);
        next(error);
    }
};

module.exports = { getFavourites, addToFavourites, removeFromFavourites }