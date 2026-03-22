const validate = require("./validator")
const animalSchema = require("../validators/cat_dog_rabbit")
const birdSchema = require("../validators/bird")
const fishSchema = require("../validators/fish")

const validateAnimalSchema = (req, res, next) => {
    const { type } = req.params

    // console.log("BODY:", req.body)
    // console.log("personality type:", typeof req.body.personality)
    // console.log(Array.isArray(req.body.personality))
    let schema

    switch (type) {
        case "heros":
        case "cats":
        case "dogs":
        case "rabbits":
            schema = animalSchema
            break
        case "birds":
            schema = birdSchema
            break
        case "fish":
            schema = fishSchema
            break
        default:
            return next({ status: 400, message: "Invalid animal type" })
    }

    //Alrighty, so here you're calling the validate middleware
    //Validate middleware returns a function that you call in the router with the zod schema as the parameter
    //Your then calling the middleware here
    //So getting the middleware and calling it here.
    /*Example:
    const makeAdder = (x) => (y) => x + y
    makeAdder(5)(3) // 8

    makeAdder(5) → returns (y) => 5 + y
    (3) → executes returned function

    A function returning a function --> called higher order function 🫡
     */
    const middleware = validate(schema)
    return middleware(req, res, next)
}

module.exports = validateAnimalSchema