const { z } = require("zod")

const birdSchema = z.object({
    name: z.string({ required_error: "Name is required" })
        .trim().min(3, { message: "Name must contain at least 3 characters." })
        .max(255, { message: "Name must not be more than 255 characters." }),

    age: z.string({ required_error: "Age is required" })
        .trim().regex(/^\d+\s(year|years|month|months|week|weeks)$/i, {
        message: "Age must be like '2 years' or '3 months'"}),

    breed: z.string({ required_error: "Breed is required" })
        .trim().min(2, { message: "Breed must contain at least 2 characters." })
        .max(255, { message: "Breed must not be more than 255 characters." }),

    sex: z.string({ required_error: "Sex is required" })
        .trim().min(4, { message: "Sex must contain at least 4 characters." })
        .max(6, { message: "Sex must not be more than 6 characters." }),

    location: z.string({ required_error: "Location is required" })
        .trim().min(3, { message: "Location must contain at least 3 characters." })
        .max(255, { message: "Location must not be more than 255 characters." }),

    story: z.string({ required_error: "Story is required" })
        .trim().min(3, { message: "Story must contain at least 3 characters." })
        .max(300, { message: "Story must not be more than 300 characters." }),

    personality: z.array(z.string())
        .min(1, { message: "Must contain at least one tag" }),

    images: z.array(z.string())
        .min(1, { message: "Must contain at least one image" }),
})

module.exports = birdSchema