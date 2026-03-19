const express = require("express")
const auth = require("../middleware/auth")
const adminControllers = require("../controllers/admin")
const router = express.Router()

router.get("/users", auth.authorizeAdmin, adminControllers.getUsers)

router.get("/contacts", auth.authorizeAdmin, adminControllers.getContacts)
router.delete("/contacts", auth.authorizeAdmin, adminControllers.deleteContact)

router.get("/products", auth.authorizeAdmin, adminControllers.getProducts)

router.get("/subscribers", auth.authorizeAdmin, adminControllers.getSubscribers)
router.delete("/subscribers", auth.authorizeAdmin, adminControllers.deleteSubscriber)

router.get('/adoption/heros', auth.authorizeAdmin, adminControllers.getAnimals('heros'))
router.get('/adoption/cats', auth.authorizeAdmin, adminControllers.getAnimals('cats'))
router.get('/adoption/dogs', auth.authorizeAdmin, adminControllers.getAnimals('dogs'))
router.get('/adoption/rabbits', auth.authorizeAdmin, adminControllers.getAnimals('rabbits'))
router.get('/adoption/birds', auth.authorizeAdmin, adminControllers.getAnimals('birds'))
router.get('/adoption/fish', auth.authorizeAdmin, adminControllers.getAnimals('fish'))

module.exports = router