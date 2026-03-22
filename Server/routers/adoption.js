const express = require("express")
const getAnimalData = require("../controllers/adoption")
const router = express.Router()

router.get('/:type', getAnimalData)
router.get('/:type/:id', getAnimalData)

module.exports = router