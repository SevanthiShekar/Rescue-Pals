const express = require("express")
const authControllers = require("../controllers/auth")
const validate = require("../middleware/validator")
const authenticateUser = require("../middleware/authenticateUser")
const zodSchemas = require("../validators/auth")

const router = express.Router();

router.get('/', authControllers.home)

router.post('/register', validate(zodSchemas.registerSchema), authControllers.register)

router.post('/login', validate(zodSchemas.loginSchema), authControllers.login)

router.get('/user', authenticateUser, authControllers.user)

router.post('/logout', authControllers.logout)

module.exports = router