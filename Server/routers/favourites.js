const express = require("express")
const auth = require("../middleware/auth")
const favouriteControllers = require("../controllers/favourites")
const router = express.Router()

router.get("/", auth.authenticateUser, favouriteControllers.getFavourites)
router.post("/", auth.authenticateUser, favouriteControllers.addToFavourites)

module.exports = router