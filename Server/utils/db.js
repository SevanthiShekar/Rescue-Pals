const mongoose = require("mongoose")

const connectDb = async () => {
    try {
        await mongoose.connect(process.env.DATABASE_URI)
        console.log(`Connection to database succeeded :)`)
    } catch (error) {
        console.error(`Connection to database failed :(`)
        process.exit(0)
    }
}

module.exports = connectDb