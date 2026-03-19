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

        res.cookie('token', token, {
            httpOnly: true, //client-side JavaScript can't accessing the cookie (document.cookie won’t show it)
            secure: process.env.NODE_ENV === 'production', //cookie is sent only over HTTPS in prod, over HTTP in dev
            sameSite: process.env.NODE_ENV === 'production' ? 'none' : 'lax', //CSRF protection in dev
            maxAge: 3 * 24 * 60 * 60 * 1000, // 3 days
            path: '/' //Ensures cookie is sent to all routes.
        });
            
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

            res.cookie('token', token, {
                httpOnly: true, //client-side JavaScript can't accessing the cookie (document.cookie won’t show it)
                secure: process.env.NODE_ENV === 'production', //cookie is sent only over HTTPS in prod, over HTTP in dev
                sameSite: process.env.NODE_ENV === 'production' ? 'none' : 'lax', //CSRF protection in dev
                maxAge: 3 * 24 * 60 * 60 * 1000, // 3 days
                path: '/' //Ensures cookie is sent to all routes.
            });

            res.status(201)
               .json({message: "Logged In Successfully",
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

const user = async (req, res, next) => {
    try {
        const data = req.user;
        const user = await User.findOne({_id: data.userId}, {password: 0})
        if(!user)
        {
            const error = new Error("User Data Not Found")
            error.statusCode = 400;
            throw error;
        }
        // console.log(user)
        res.status(200).json({message: "Fetched User Data Sucessfully", data: user})
    
    } catch (error) {
        console.error("Error from user route: ",error)
        next(error)         
    }
}

const editUser = async (req, res, next) => {
    try {
        const editedUser = req.body
        // console.log("Fron edit controller:", editedUser)
        const updatedUser = await User.findByIdAndUpdate(
            editedUser._id , 
            { $set: editedUser }, 
            { new: true, 
              projection: { password: 0 }
            }
        )
        // console.log(updatedUser)
        if (!updatedUser) {
            const error = new Error("User Not found")
            error.statusCode = 404;
            throw error;
        }

        res.status(204).json({ message: "User updated successfully", updatedUser })
    } catch (error) {
        console.error(error)
        next(error)
    }
}

const logout = async (req, res, next) => {
    try {
    res.clearCookie('token', {
        httpOnly: true, 
        secure: process.env.NODE_ENV === 'production', 
        sameSite: process.env.NODE_ENV === 'production' ? 'none' : 'lax', 
        path: '/' 
    })
    res.status(200).json({message: "User Logged Out Sucessfully"})
    
    } catch (error) {
        next(error)         
    }
}

module.exports = { home, register, login, user, logout, editUser }