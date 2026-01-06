const express = require("express")
const getProducts = require("../controllers/product")

const router = express.Router()

router.get("/merch", getProducts('merch'))
router.get("/dogs", getProducts('dogs'))
router.get('/cats', getProducts('cats'))
router.get('/rabbits', getProducts('rabbits'))
router.get('/birds', getProducts('birds'))
router.get('/fish', getProducts('fish'))

router.get("/merch/:id", getProducts('merch'))
router.get("/dogs/:id", getProducts('dogs'))
router.get('/cats/:id', getProducts('cats'))
router.get('/rabbits/:id', getProducts('rabbits'))
router.get('/birds/:id', getProducts('birds'))
router.get('/fish/:id', getProducts('fish'))

module.exports = router