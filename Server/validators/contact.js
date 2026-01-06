const {z} = require("zod")

const contactSchema = z.object({
    username: z.string({required_error: "Name is required"})
               .trim().min(3, {message: "Name must contain at least 3 characters."})
               .max(255, {message: "Name must not be more than 255 characters."}),

    email: z.string({required_error: "Email is required"})
            .trim().email({message: "Invalid email address"})
            .min(3, {message: "Email must contain at least 3 characters."})
            .max(255, {message: "Email must not be more than 255 characters."}),

    topic: z.string({required_error: "Topic is required"})
            .min(1, {message: "Topic is required"}),

    message: z.string({required_error: "Message is required"})
              .trim().min(10, {message: "Message must contain at least 10 characters."})
              .max(300, {message: "Message must not be more than 300 characters."})
})

module.exports = contactSchema