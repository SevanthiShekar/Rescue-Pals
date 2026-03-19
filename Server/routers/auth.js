const express = require("express")
const authControllers = require("../controllers/auth")
const validate = require("../middleware/validator")
const auth = require("../middleware/auth")
const zodSchemas = require("../validators/auth")

const router = express.Router();

router.get('/', authControllers.home)

router.post('/register', validate(zodSchemas.registerSchema), authControllers.register)

router.post('/login', validate(zodSchemas.loginSchema), authControllers.login)

router.get('/user', auth.authenticateUser, authControllers.user)

router.put('/user', auth.authenticateUser, authControllers.editUser)

router.post('/logout', authControllers.logout)

module.exports = router