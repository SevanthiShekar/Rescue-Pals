const express = require("express")
const validate = require("../middleware/validator")
const applicationSchema = require("../validators/application")
const applicationControllers = require("../controllers/application")
const auth = require("../middleware/auth")
const router = express.Router()

router.post("/", validate(applicationSchema), auth.authenticateUser, applicationControllers.postApplication)
router.get("/me", auth.authenticateUser, applicationControllers.getMyApplications)
router.get("/", auth.authorizeAdmin, applicationControllers.getAllApplications)
router.patch("/:id/status", auth.authorizeAdmin, applicationControllers.updateStatus)


module.exports = router