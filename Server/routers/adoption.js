const express = require("express")
const getAnimalData = require("../controllers/adoption")
const router = express.Router()

router.get('/cats', getAnimalData('cats'))
router.get('/dogs', getAnimalData('dogs'))
router.get('/rabbits', getAnimalData('rabbits'))
router.get('/birds', getAnimalData('birds'))
router.get('/fish', getAnimalData('fish'))

router.get('/cats/:id', getAnimalData('cats'))
router.get('/dogs/:id', getAnimalData('dogs'))
router.get('/rabbits/:id', getAnimalData('rabbits'))
router.get('/birds/:id', getAnimalData('birds'))
router.get('/fish/:id', getAnimalData('fish'))

module.exports = router