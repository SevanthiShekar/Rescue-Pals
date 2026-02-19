const mongoose = require("mongoose")

const applicationSchema = new mongoose.Schema({

    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },

    animalId: {
        type: mongoose.Schema.Types.ObjectId,
        required: true
    },

    animalType: {
        type: String,
        required: true
    },

    message: {
        type: String,
        required: true
    },

    status: {
        type: String,
        enum: ["pending", "approved", "rejected"],
        default: "pending"
    }

}, { timestamps: true })

applicationSchema.index(
  { user: 1, animalId: 1 },
  { unique: true }
)
//For every combination of user X pet, there should be only one entry
//So the same user can't apply twice for the same animal

module.exports = mongoose.model("Application", applicationSchema)
