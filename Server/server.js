require("dotenv").config()
const express = require("express")
const cors = require("cors")
const authRouter = require("./routers/auth")
const contactRouter = require("./routers/contact")
const adoptionRouter = require("./routers/adoption")
const productRouter = require("./routers/product")
const subscribeRouter = require("./routers/subscribe")
const adminRouter = require("./routers/admin")
const applicationRouter = require("./routers/application")
const cartRouter = require("./routers/cart")
const favouriteRouter = require("./routers/favourites")
const cookieParser = require("cookie-parser");
const errorMiddleware = require("./middleware/errorHandler")

const connectDb = require("./utils/db")

const app = express()

app.use(cookieParser());

const allowedOrigins = 
    ["http://localhost:5173", 
     "http://localhost:5174", 
     "https://rescue-pals-sevanthishekar.vercel.app",
     process.env.FRONTEND_TUNNEL //For responsivness
    ]

app.use(cors({
    origin: allowedOrigins,
    methods: ["GET", "POST", "PUT", "DELETE", "PATCH"],
    credentials: true
}))

app.use("/uploads", express.static("uploads"));
app.use(express.json())

app.use("/", authRouter)
app.use("/adoption", adoptionRouter)
app.use("/products", productRouter)
app.use("/contact", contactRouter)
app.use("/subscribe", subscribeRouter)
app.use("/admin", adminRouter)
app.use("/application", applicationRouter)
app.use("/cart", cartRouter)
app.use("/favourites", favouriteRouter)

app.get("/health", (req, res) => {
  res.status(200).send("OK");
});
//This is to fix render cold start issues. Wake up the server before any requests.

app.use(errorMiddleware)

connectDb().then( () => {
    app.listen(process.env.PORT, () => {
        console.log(`Server is up and running`)
    })
})
