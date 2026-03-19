const express = require("express")
const auth = require("../middleware/auth")
const cartControllers = require("../controllers/cart")
const router = express.Router()

router.post("/", auth.authenticateUser, cartControllers.addToCart)
router.get("/", auth.authenticateUser, cartControllers.getCart)
router.delete("/", auth.authenticateUser, cartControllers.removeFromCart)

module.exports = router