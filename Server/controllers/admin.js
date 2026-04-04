const fs = require("fs")
const path = require("path")
const User = require("../models/user")
const Contact = require("../models/contact")
const Subscriber = require("../models/subscriber")
const Product = require("../models/products")
const getCollection = require("../utils/adoptionHelpers")

//Read Logic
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

const getAnimals = async (req, res, next) => {
    try {
        // console.log("Called Function")
        const collection = getCollection(req.params.type)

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

//Delete Logic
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
    //    console.log("Entered Function")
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

const deleteAnimal = async (req, res, next) => {
    try {
        const { type, id } = req.params

        const collection = getCollection(type)

        const animal = await collection.findById(id)

        if (!animal) {
            const error = new Error("Animal not found")
            error.statusCode = 404
            throw error
        }

        // delete images from disk
        animal.images?.forEach(img => {
            const filePath = path.join("uploads", "adoption", type, img)

            if (fs.existsSync(filePath)) {
                fs.unlinkSync(filePath)
            }
        })

        const result = await collection.deleteOne({ _id: id })

        if (result.deletedCount === 0) {
            const error = new Error("Could not delete animal")
            error.statusCode = 404
            throw error
        }

        res.status(204).json({ message: "Animal deleted successfully" })

    } catch (error) {
        console.error(error)
        next(error)
    }
}

//Edit Logic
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

const editAnimal = async (req, res, next) => {
    try {
        const { type, id } = req.params

        const collection = getCollection(type)
        const animal = await collection.findById(id)

        if (!animal) {
            const error = new Error("Animal not found")
            error.statusCode = 404
            throw error
        }

        // delete old images only if new uploaded
        if (req.files && req.files.length > 0) {
            animal.images?.forEach(img => {
                const filePath = path.join("uploads", "adoption", type, img)

                if (fs.existsSync(filePath)) {
                    fs.unlinkSync(filePath)
                }
            })

            req.body.images = req.files.map(file => file.filename)
        }

        const result = await collection.updateOne(
            { _id: id },
            { $set: req.body }
        )

        if (result.matchedCount === 0) {
            const error = new Error("Could not update animal")
            error.statusCode = 404
            throw error
        }

        res.status(204).json({ message: "Animal updated successfully" })

    } catch (error) {
        console.error(error)
        next(error)
    }
}

//Add Logic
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

const addAnimal = async (req, res, next) => {
    try {
        const { type } = req.params
        const collection = getCollection(type)

        const imagePaths = req.files
            ? req.files.map(file => file.filename)
            : []

        const newAnimal = new collection({
            ...req.body,
            images: imagePaths
        })

        await newAnimal.save()

        res.status(201).json({
            message: "Animal added successfully",
            data: newAnimal
        })

    } catch (error) {
        console.error(error)
        next(error)
    }
}

module.exports = { getUsers, getContacts, getSubscribers, getProducts, getAnimals,
                   deleteSubscriber, deleteContact, deleteUser, deleteProduct, deleteAnimal,
                   editUser, editProduct, editAnimal,
                   addProduct, addAnimal
}