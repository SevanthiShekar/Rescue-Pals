const { z } = require("zod");

const productSchema = z.object({
    name: z.string({ required_error: "Product name is required" })
        .trim()
        .min(3)
        .max(255),

    category: z.string({ required_error: "Category is required" })
        .trim()
        .min(2),

    company: z.string({ required_error: "Company is required" })
        .trim()
        .min(2),

    price: z.preprocess(
        (val) => Number(val), //preprocessing incase they send string via. postman etc.
        z.number().min(0, { message: "Price cannot be negative" })
    ),

    quantity: z.string({ required_error: "Quantity is required" })
        .trim()
        .min(1),

    description: z.string({ required_error: "Description is required" })
        .trim()
        .min(10)
        .max(1000),

    images: z.array(z.string()).optional().default([]),

    rating: z.preprocess(
        (val) => Number(val),
        z.number().min(0).max(5)
    ).optional(),

    numReviews: z.preprocess(
        (val) => Number(val),
        z.number().int().min(0)
    ).optional(),

    //need this check cause even though you're adding a boolean
    //when appeding to formData it becomes a string
    inStock: z.preprocess(
        (val) => {
            if (val === "true") return true;
            if (val === "false") return false;
            return val;
        },
        z.boolean()
    ).optional()
});

module.exports = productSchema;