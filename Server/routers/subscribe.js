const express = require("express")
const subscriberControllers = require("../controllers/subscribe")
const router = express.Router()

router.post("/", subscriberControllers.addSubscriber)

module.exports = router