const fs = require("fs")
const path = require("path")
const User = require("../models/user")
const Contact = require("../models/contact")
const Subscriber = require("../models/subscriber")
const Product = require("../models/products")
const Cat_Dog_Rabbit = require("../models/adoption/cat_dog_rabbit")
const Bird = require("../models/adoption/bird")
const Fish = require("../models/adoption/fish")

const getUsers = async (req, res, next) => {
    try {
        const users = await User.find({}, {password: 0})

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

const deleteUser = async (req, res, next) => {
    try {
        /*{
        acknowledged: true,
        deletedCount: 1
        } */
       console.log("Entered Function")
        const result = await User.deleteOne({ _id: req.params.id })

        if (result.deletedCount === 0) {
            const error = new Error("User Not found");
            error.statusCode = 404;
            throw error;
        }

        res.status(204).json({ message: "User deleted successfully" })
    } catch (error) {
        console.error(error)
        next(error)
    }
}

const deleteProduct = async (req, res, next) => {
    try {
        const product = await Product.findById(req.params.id)

        if (!product) {
            const error = new Error("Product not found")
            error.statusCode = 404
            throw error
        }

        // deleting images from disk aka server uploads folder
        product.images.forEach(img => {
            const filePath = path.join("uploads", "products", img)
            if (fs.existsSync(filePath)) {
                fs.unlinkSync(filePath)
            }
        })

        const result = await Product.deleteOne({ _id: req.params.id })
        /* 
        {
            acknowledged: true,
            deletedCount: 1
        }
        */
        if (result.deletedCount === 0) {
            const error = new Error("Could Not Delete Product")
            error.statusCode = 404
            throw error
        }
        res.status(204).json({ message: "Product deleted successfully" })
    } catch (error) {
        console.error(error)
        next(error)
    }
}

const editUser = async (req, res, next) => {
    try {
        const editedUser = req.body
        // console.log(editedUser)
        const result = await User.updateOne({ _id: req.params.id }, {
            $set: editedUser
        })
        // console.log(result)
        /*{
        acknowledged: true,
        modifiedCount: 1,
        upsertedId: null,
        upsertedCount: 0,
        matchedCount: 1
        } */

        if (result.matchedCount === 0) {
            const error = new Error("User Not found");
            error.statusCode = 404;
            throw error;
        }

        res.status(204).json({ message: "User updated successfully" })
    } catch (error) {
        console.error(error)
        next(error)
    }
}

const editProduct = async (req, res, next) => {
    try {
        const product = await Product.findById(req.params.id)

        if (!product) {
            const error = new Error("Product not found")
            error.statusCode = 404
            throw error
        }

        /*Alright So,
        1. Multer uploads the new files 
        2. You fetch the current product
        3. Remove old images
        4. Add new images*/
        // if new images are uploaded, delete old ones
        if (req.files && req.files.length > 0) {
            // deleting old files
            product.images.forEach(img => {
                const filePath = path.join("uploads", "products", img)
                if (fs.existsSync(filePath)) {
                    fs.unlinkSync(filePath)
                }
            })

            //adding new images
            req.body.images = req.files.map(file => file.filename)
        }

        const result = await Product.updateOne(
            { _id: req.params.id },
            { $set: req.body }
        )
        /*
        {
            acknowledged: true,
            modifiedCount: 1,
            matchedCount: 1
        }
        */
        if (result.matchedCount === 0) {
            const error = new Error("Could Not Update Product")
            error.statusCode = 404
            throw error
        }
        res.status(204).json({ message: "Product updated successfully" })
    } catch (error) {
        console.error(error)
        next(error)
    }
}

const addProduct = async (req, res, next) => {
    try {
        const {
            name,
            category,
            company,
            price,
            quantity,
            description,
            rating,
            numReviews,
            inStock
        } = req.body;

        // Handling multiple images :)
        const imagePaths = req.files
            ? req.files.map(file => file.filename)
            : [];

        const newProduct = new Product({
            name,
            category,
            company,
            price,
            quantity,
            description,
            images: imagePaths,
            rating: rating || 0,
            numReviews: numReviews || 0,
            inStock: inStock ?? true
        });

        await newProduct.save();

        res.status(201).json({
            message: "Product added successfully",
            product: newProduct
        });

    } catch (error) {
        console.error(error);
        next(error);
    }
}

module.exports = { getUsers, getContacts, getSubscribers, getProducts, getAnimals,
                   deleteSubscriber, deleteContact, deleteUser, deleteProduct,
                   editUser, editProduct,
                   addProduct
}