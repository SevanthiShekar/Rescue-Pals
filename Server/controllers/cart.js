const User = require("../models/user")

const getCart = async (req, res, next) => {
    try {
        const userCart = await User.findById({_id: req.user.userId}).populate("cart", "name company category price quantity images")

        if(!userCart)
        {
            const error = new Error ('User Not Found')
            error.statusCode = 400
            throw error
        }

        // console.log(userCart)
        res.status(200).json({message: "Fetched Cart Details Successfully", userCart})
        
    } catch (error) {
        console.log(error)
        next(error)
    }
}

const addToCart = async (req, res, next) => {
    try {
        const user = await User.findByIdAndUpdate(req.user.userId, {
                            $addToSet: { cart: req.body.productId }
                            })
        //Adding to set to prevent duplicates.
        //Although you'll hide the button once in cart in the UI,
        //Addtional requests can be sent throught postman etc. 
        //So better check here as well :)

        if(!user)
        {
            const error = new Error ('Could not add to cart')
            error.statusCode = 400
            throw error
        }

        res.status(200).json({message: "Product Added To Cart"})

    } catch (error) {
        console.log(error)
        next(error)
    }
}

module.exports = { getCart, addToCart }