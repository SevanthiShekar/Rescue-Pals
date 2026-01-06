const User = require("../models/user")

const home = async (req, res) => {
    try {
        res.status(200).send("Welcome to Rescue Pals")
    } catch (error) {
        console.log(error)
    }
}

const register = async (req, res, next) => {
    try {
        const {username, email, phone, password} = req.body
        const userExists = await User.findOne({email: email})

        if(userExists)
        {
            const error = new Error("Email already exists")
            error.statusCode = 400
            throw error
        }

        const userCreated = await User.create({username, email, phone, password})
        /*
            Same as -->
            const user = new User({ username, email, phone, password })
            const userCreated = await user.save()
         */

        const token = await userCreated.generateToken()
        res.status(201).json({message: "User Created Successfully",
                              token: token, userId: userCreated._id.toString()
        })

    } catch (error) {
        console.log(error)
        next(error)
    }
}

const login = async (req, res, next) => {
    try {
        const {email, password} = req.body
        const userExists = await User.findOne({email: email})

        if(!userExists)
        {
            const error = new Error("Invalid Credentials")
            error.statusCode = 400
            throw error
        }

        const isValidUser = await userExists.comparePassword(password)

        if(isValidUser)
        {
            const token = await userExists.generateToken()
            res.status(201)
               .json({messge: "Logged In Successfully",
                      token: token, userId: userExists._id.toString()})
        }
        else
        {
            const error = new Error("Invalid Credentials")
            error.statusCode = 401
            throw error
        }

    } catch (error) {
        console.error(error)
        next(error)   
    }
}

module.exports = { home, register, login }