const express = require("express")
const auth = require("../middleware/auth")
const adminControllers = require("../controllers/admin")
const validate = require("../middleware/validator")
const productSchema = require("../validators/product");
const upload = require("../middleware/multer");
const validateAnimalSchema = require("../middleware/animalSchemaValidator");
const parseJSONFields = require("../middleware/parseJSON")
const attachImages = require("../middleware/attachImages")
const router = express.Router()

router.get("/users", auth.authorizeAdmin, adminControllers.getUsers)
router.put("/users/edit/:id", auth.authorizeAdmin, adminControllers.editUser)
router.delete("/users/delete/:id", auth.authorizeAdmin, adminControllers.deleteUser)

router.get("/contacts", auth.authorizeAdmin, adminControllers.getContacts)
router.delete("/contacts", auth.authorizeAdmin, adminControllers.deleteContact)

router.get("/products", auth.authorizeAdmin, adminControllers.getProducts)
router.put("/products/edit/:id", auth.authorizeAdmin, upload.array("images", 5), adminControllers.editProduct)
router.delete("/products/delete/:id", auth.authorizeAdmin, adminControllers.deleteProduct)
//multer first, then zod validation
router.post("/products/add", upload.array("images", 5), validate(productSchema), adminControllers.addProduct);

router.get("/subscribers", auth.authorizeAdmin, adminControllers.getSubscribers)
router.delete("/subscribers", auth.authorizeAdmin, adminControllers.deleteSubscriber)

router.get('/adoption/:type', auth.authorizeAdmin, adminControllers.getAnimals)
router.delete("/adoption/:type/:id", auth.authorizeAdmin, adminControllers.deleteAnimal)
//parsing json cause everything is sent as JSON strings, even boolean, arrays, nested objects. So you parse it :)
//attaching images => images are part of req.files not req.body.
//So although controller gets it directly from req.files, for zod you need to attach it to the body 
//cause you are validating req.body and that doesn't have the image files.
router.post("/adoption/:type/add", upload.array("images", 5), parseJSONFields, attachImages,
                                    validateAnimalSchema, auth.authorizeAdmin, adminControllers.addAnimal)
router.put("/adoption/:type/edit/:id", upload.array("images", 5), parseJSONFields, attachImages,
                                    validateAnimalSchema, auth.authorizeAdmin, adminControllers.editAnimal)

module.exports = router