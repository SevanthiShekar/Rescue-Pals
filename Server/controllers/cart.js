const User = require("../models/user")

const getCart = async (req, res, next) => {
    try {
        const userCart = await User.findById({_id: req.user.userId}).populate("cart.productId", "name company category price quantity images")

        if(!userCart)
        {
            const error = new Error ('User Not Found')
            error.statusCode = 400
            throw error
        }

        const formattedCart = userCart?.cart?.map(item => ({
            ...item.productId._doc,
            count: item.count
        }));

        // console.log(userCart)
        //._doc gives the raw plain JavaScript object inside the mongoose document that you'll spread
        res.status(200).json({message: "Fetched Cart Details Successfully", userCart: formattedCart})
        
    } catch (error) {
        console.log(error)
        next(error)
    }
}

const addToCart = async (req, res, next) => {
    try {
        const user = await User.findByIdAndUpdate(req.user.userId, {
                            $addToSet: { cart: {
                                                productId: req.body.productId,
                                                count: req.body.count
                                                } 
                                        }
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

const removeFromCart = async (req, res, next) => {
    try {
        //Alright so here you're using pull cause unset is used to remove a field.
        //Here you're removing a value from an array, not an entire field.
        // console.log(req.body)
        const user = await User.findByIdAndUpdate(
            req.user.userId,
            {
            $pull: { cart: { productId: req.body.productId } }
            },
            { new: true }
        );
        // console.log(user)
        if (!user) {
            const error = new Error("Could not remove from cart");
            error.statusCode = 400;
            throw error;
        }

        res.status(200).json({ message: "Removed From Cart" });

    } catch (error) {
        console.log(error);
        next(error);
    }
};

module.exports = { getCart, addToCart, removeFromCart }