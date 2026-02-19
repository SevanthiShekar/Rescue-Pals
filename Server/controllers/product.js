const Product = require("../models/products")

const getProducts = (category) => {
    return async (req, res, next) => {
        try {

            const products = req.params.id ?
            await Product.find({_id: req.params.id}) :
            await Product.find({category: category}, {name: 1, price: 1, quantity:1, images: 1, 
                                                      rating: 1, numReviews: 1, inStock: 1})           

            if(products.length === 0)
            {
                const error = new Error ('No Products Found')
                error.statusCode = 400
                throw error
            }
            res.status(200).json({products})

        } catch (error) {
            console.error(error)
            next(error)
        }
    }
}

module.exports = getProducts