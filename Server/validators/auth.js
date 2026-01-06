const {z} = require("zod")

const registerSchema = z.object({
    username: z.string({required_error: "Name is required"})
               .trim().min(3, {message: "Name must contain at least 3 characters."})
               .max(255, {message: "Name must not be more than 255 characters."}),

    email: z.string({required_error: "Email is required"})
            .trim().email({message: "Invalid email address"})
            .min(3, {message: "Email must contain at least 3 characters."})
            .max(255, {message: "Email must not be more than 255 characters."}),

    phone: z.string({required_error: "Phone is required"})
            .trim().min(10, {message: "Phone must contain at least 10 characters."})
            .max(20, {message: "Phone must not be more than 20 characters."}),

    password: z.string({required_error: "Password is required"})
               .trim().min(7, {message: "Password must contain at least 7 characters."})
               .max(1024, {message: "Password must not be more than 1024 characters."})
})

const loginSchema = z.object({
    email: z.string({required_error: "Email is required"})
            .trim().email({message: "Invalid Credentials"})
            .min(3, {message: "Invalid Credentials"})
            .max(255, {message: "Invalid Credentials"}),
            
    password: z.string({required_error: "Password is required"})
               .trim().min(7, {message: "Invalid Credentials"})
               .max(1024, {message: "Invalid Credentials"})
})

module.exports = {registerSchema, loginSchema}