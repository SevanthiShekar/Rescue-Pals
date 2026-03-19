const mongoose = require("mongoose")
const bcrypt = require("bcrypt")
const jwt = require("jsonwebtoken")

const userSchema = new mongoose.Schema({
    username: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true
    },
    phone: {
        type: String,
        required: true
    },
    password: {
        type: String,
        required: true
    },
    isAdmin: {
        type: Boolean,
        default: false
    },
    favourites: [
        {
            animalId: {
                type: mongoose.Schema.Types.ObjectId,
                required: true
            },
            category: {
                type: String,
                required: true
            }
        }
    ],
    cart: [
        {
            productId: {
                type: mongoose.Schema.Types.ObjectId,
                ref: "Product",
                required: true
            },
            count: {
                type: Number,
                default: 1
            }
        }
    ]
})

/*
    If password is involved → use .save()
    Ex: const user = await User.findById(id)
        user.password = newPassword
        await user.save()   // pre-save hook triggers

    If normal profile fields → use .findOneAndUpdate()
    Ex: await User.findByIdAndUpdate(id, { name: "New Name" })
    NEVER update password directly with .findOneAndUpdate() without hashing manually
*/


//this is triggered when you use .save()
userSchema.pre('save', async function(next) {
    const user = this

    //checks if it's been modified against the previous value
    if(!user.isModified("password"))
    {
        next();
    }

    try {
        const salt = await bcrypt.genSalt()
        const hashedPassword = await bcrypt.hash(user.password, salt)
        user.password = hashedPassword
    } catch (error) {
        next(error)
    }
})

userSchema.methods.comparePassword = async function (password) {
    return bcrypt.compare(password, this.password)
}

userSchema.methods.generateToken = async function () {
    try {
        return jwt.sign({
            userId: this._id.toString(),
            email: this.email,
            isAdmin: this.isAdmin            
        }, 
        process.env.JWT_SECRET_KEY,
        {
            expiresIn: "3d"
        }
    )
    } catch (error) {
        console.error(error)
    }
}

const User = new mongoose.model("User", userSchema)
module.exports = User
