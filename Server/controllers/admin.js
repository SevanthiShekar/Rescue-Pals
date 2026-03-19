const User = require("../models/user")
const Contact = require("../models/contact")
const Subscriber = require("../models/subscriber")
const Product = require("../models/products")
const Cat_Dog_Rabbit = require("../models/adoption/cat_dog_rabbit")
const Bird = require("../models/adoption/bird")
const Fish = require("../models/adoption/fish")

const getUsers = async (req, res, next) => {
    try {
        const users = await User.find({}, {password: 0, isAdmin: 0})

        if(!users)
        {
            const error = new Error("Cannot get users data")
            error.statusCode = 400;
            throw error;
        }

        res.status(200).json({message: "Fetched Users Successfully", users})
    } catch (error) {
        console.error(error)
        next(error)
    }
}

const getContacts = async (req, res, next) => {
    try {
        const contacts = await Contact.find({})

        if(!contacts)
        {
            const error = new Error("Cannot get contacts data")
            error.statusCode = 400;
            throw error;
        }

        res.status(200).json({message: "Fetched Contacts Successfully", contacts})
    } catch (error) {
        console.error(error)
        next(error)
    }
}

const getSubscribers = async (req, res, next) => {
    try {
        const subscribers = await Subscriber.find({})

        if(!subscribers)
        {
            const error = new Error("Cannot get subscribers data")
            error.statusCode = 400;
            throw error;
        }

        res.status(200).json({message: "Fetched Subscribers Successfully", subscribers})
    } catch (error) {
        console.error(error)
        next(error)        
    }
}

const getProducts = async (req, res, next) => {
    try {
        const products = await Product.find({})

        if(!products)
        {
            const error = new Error("Cannot get products data")
            error.statusCode = 400;
            throw error;
        }

        res.status(200).json({message: "Fetched Products Successfully", products})
    } catch (error) {
        console.error(error)
        next(error)        
    }
}

const getAnimals = (type) => {
        return async (req, res, next) => {
        try {
            let collection;
            switch(type)
            {
                case 'heros':
                    collection = Cat_Dog_Rabbit.Hero
                    break
                case 'cats':
                    collection = Cat_Dog_Rabbit.Cat
                    break
                case 'dogs':
                    collection = Cat_Dog_Rabbit.Dog
                    break
                case 'rabbits':
                    collection = Cat_Dog_Rabbit.Rabbit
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

            const data = await collection.find()

            if(!data || data.length === 0)
            {
                const error = new Error("Cannot get adoption data")
                error.statusCode = 400;
                throw error;
            }
            // console.log(data)
            res.status(200).json({message: "Fetched Adoption Data Successfully", data})
            
        } catch (error) {
            console.error(error)
            next(error)
        }
    }
}

const deleteSubscriber = async (req, res, next) => {
    try {
        const result = await Subscriber.deleteOne({ email: req.body.email });

        if (result.deletedCount === 0) {
            const error = new Error("Subscriber not found");
            error.statusCode = 404;
            throw error;
        }

        res.status(200).json({ message: "Unsubscribed successfully" });

    } catch (error) {
        console.log(error);
        next(error);
    }
};

const deleteContact = async (req, res, next) => {
    try {
        const result = await Contact.deleteOne({ _id: req.body.id });

        if (result.deletedCount === 0) {
            const error = new Error("Contact not found");
            error.statusCode = 404;
            throw error;
        }

        res.status(200).json({ message: "Contact deleted successfully" });

    } catch (error) {
        console.log(error);
        next(error);
    }
};
module.exports = { getUsers, getContacts, getSubscribers, getProducts, getAnimals,
                   deleteSubscriber, deleteContact
}