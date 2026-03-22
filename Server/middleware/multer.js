const multer = require("multer");
const fs = require("fs")
const path = require("path")

const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        if (req.path.includes("products")) {
            cb(null, "uploads/products");
        } 
        else if (req.path.includes("adoption")) {

            const type = req.params.type || "others"
            const uploadPath = path.join("uploads", "adoption", type)

            // creating a folder if it does not exist
            fs.mkdirSync(uploadPath, { recursive: true })

            cb(null, uploadPath)
        } 
        else {
            cb(null, "uploads");
        }
    },

    filename: (req, file, cb) => {
        const uniqueName = Date.now() + "-" + file.originalname;
        cb(null, uniqueName);
    }
});

// File filtering (only images are allowed :))
const fileFilter = (req, file, cb) => {
    const allowedTypes = ["image/jpeg", "image/png", "image/jpg", "image/webp"];

    if (allowedTypes.includes(file.mimetype)) {
        cb(null, true);
    } else {
        const error = new Error("Only image files (.jpeg, .jpg, .webp, .png) are allowed.")
        error.statusCode = 404
        cb(error, false);
    }
};

const upload = multer({
    storage,
    fileFilter
});

module.exports = upload;