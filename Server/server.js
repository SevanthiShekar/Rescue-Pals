require("dotenv").config()
const express = require("express")
const authRouter = require("./routers/auth")
const contactRouter = require("./routers/contact")
const adoptionRouter = require("./routers/adoption")
const productRouter = require("./routers/product")
const errorMiddleware = require("./middleware/errorHandler")

const connectDb = require("./utils/db")

const app = express()

app.use(express.json())

app.use("/", authRouter)
app.use("/adoption", adoptionRouter)
app.use("/products", productRouter)
app.use("/contact", contactRouter)

app.use(errorMiddleware)

connectDb().then( () => {
    app.listen(process.env.PORT, () => {
        console.log(`Server is up and running`)
    })
})
