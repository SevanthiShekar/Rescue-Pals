const {z} = require("zod")

const animalSchema = z.object({
    name: z.string({required_error: "Name is required"})
            .trim().min(3, {message: "Name must contain at least 3 characters."})
            .max(255, {message: "Name must not be more than 255 characters."}),

    age: z.string({required_error: "Age is required"})
          .trim().min(7, {message: "Age must contain at least 7 characters."})
          .max(15, {message: "Age must not be more than 15 characters."}),

    weight: z.number({required_error: "Weight is required"}),

    breed: z.string({required_error: "Breed is required"}),

    sex: z.string({required_error: "Sex is required"})
          .trim().min(4, {message: "Sex must contain at least 4 characters."})
          .max(6, {message: "Sex must not be more than 6 characters."}),

    neutered: z.boolean({required_error: "Neutered information is required"}),

    vaccination: z.object({
        vaccinated: z.boolean({required_error: "Vaccination information is required"}),
        clinic: z.string().optional()
                 .trim().max(255, {message: "Clinic name must not be more than 255 characters."}),
    }),

    location : z.string({required_error: "Location is required"})
                 .trim().min(3, {message: "Location must contain at least 3 characters."})
                 .max(255, {message: "Location must not be more than 255 characters."}),

    story : z.string({required_error: "Story is required"})
                 .trim().min(3, {message: "Story must contain at least 3 characters."})
                 .max(300, {message: "Story must not be more than 300 characters."}),

    personality : z.array(z.string()).min(1, {message: "Must contain at least one tag"}),

    fostered: z.object({
        is_fostered: z.boolean({required_error: "Foster information is required"}),
        notes: z.string().optional()
                 .trim().max(255, {message: "Note must not be more than 255 characters."}),
    }),

    special_needs: z.object({
        has_special_needs: z.boolean({required_error: "Special needs information is required"}),
        notes: z.string().optional()
                 .trim().max(255, {message: "Note must not be more than 255 characters."}),
    }),

    returned: z.object({
        was_returned: z.boolean({required_error: "Returned is required"}),
        reason: z.string().optional()
                 .trim().max(255, {message: "Reason must not be more than 255 characters."}),
    }),

    images: z.array(z.string()).min(1, {message: "Must contain at least one image"}),
})

module.exports = animalSchema