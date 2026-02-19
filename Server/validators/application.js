const { z } = require("zod")

const applicationSchema = z.object({

    animalId: z
        .string({ required_error: "Animal ID is required" })
        .trim()
        .min(1, { message: "Animal ID is required" }),

    animalType: z
        .string({ required_error: "Animal type is required" })
        .trim()
        .refine(val => 
            ["Dog", "Cat", "Rabbit", "Bird", "Fish", "Hero"].includes(val),
            { message: "Invalid animal type" }
        ),

    message: z
        .string({ required_error: "Message is required" })
        .trim()
        .min(10, { message: "Message must contain at least 10 characters." })
        .max(500, { message: "Message must not be more than 500 characters." })

})

module.exports = applicationSchema
