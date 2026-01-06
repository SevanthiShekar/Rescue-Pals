const express = require("express")
const validate = require("../middleware/validator")
const contactSchema = require("../validators/contact")
const contact = require('../controllers/contact') 

const router = express.Router()

router.post("/", validate(contactSchema), contact)

module.exports = router