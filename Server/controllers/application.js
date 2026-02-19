const Application = require("../models/application")
const animalCollections = require("../models/adoption/cat_dog_rabbit")
const Bird = require("../models/adoption/bird")
const Fish = require("../models/adoption/fish")

const postApplication = async (req, res, next) => {
        try {
        const { animalId, animalType, message } = req.body
        // console.log(req.user)

        //Taking user from middleware rather than frontend to ensure the same logged in user 
        //is submitting the request and not for someone else
        const application = await Application.create({
            user: req.user.userId, 
            animalId,
            animalType,
            message
        })
        if(!application)
        {
            const error = new Error("Could not submit application")
            error.statusCode = 400
            throw error
        }
        return res.status(201).json({message: "Application Submitted Succesfully"})
    } catch (error) {
        console.log(error)
        if (error.code === 11000) {
            const duplicateError = new Error("You have already applied for this animal.")
            duplicateError.statusCode = 400
            return next(duplicateError)
        }
        next(error)
    }
}

const getMyApplications = async (req, res, next) => {
    try {

        //Always get id from middleware and not params cause one user can get data of another user by 
        //sending in another user's id
        const applications = await Application.find({user: req.user.userId}).sort({createdAt: -1})     

        if(applications.length === 0)
        {
            const error = new Error ('No Applications Found')
            error.statusCode = 400
            throw error
        }

        const collections = {
            "Dog": animalCollections.Dog, "Cat": animalCollections.Cat, 
            "Bird": Bird, "Rabbit": animalCollections.Rabbit,
            "Fish": Fish, "Hero": animalCollections.Hero
        }

        //You're wrapping in Promise all cause each time map is mapping to an async function that
        //returns a promise that needs to be resolved
        const formattedApplications = await Promise.all(applications.map(async (application) => {
            const Model = collections[application.animalType]
            const animalData = await Model.findById(application.animalId)
            // console.log(animalData)
            return({
                _id: application._id,
                animalName: animalData?.name || "Unknown",
                breed: animalData?.breed || animalData?.species || "N/A",
                age: animalData?.age || "N/A",
                sex: animalData?.sex || "N/A",
                location: animalData.location,
                animalType: application.animalType,
                message: application.message,
                status: application.status,
                submitted: application.createdAt
            })
        }))

        res.status(200).json({applications: formattedApplications})

    } catch (error) {
        console.error(error)
        next(error)
    }
}

const getAllApplications = async (req, res, next) => {
    try {

        const applications = await Application.find({}).populate("user", "username email phone")
                                              .sort({createdAt: -1})          

        if(applications.length === 0)
        {
            const error = new Error ('No Applications Found')
            error.statusCode = 400
            throw error
        }

        const collections = {
            "Dog": animalCollections.Dog, "Cat": animalCollections.Cat, 
            "Bird": Bird, "Rabbit": animalCollections.Rabbit,
            "Fish": Fish, "Hero": animalCollections.Hero
        }

        const formattedApplications = await Promise.all(applications.map(async (application) => {
            const Model = collections[application.animalType]
            const animalData = await Model.findById(application.animalId)
            // console.log(animalData)
            return({
                _id: application._id,
                user: {
                    name: application.user?.username || "Unknown",
                    email: application.user?.email || "N/A",
                    phone: application.user?.phone || "N/A"
                },
                animalName: animalData?.name || "Unknown",
                breed: animalData?.breed || animalData?.species || "N/A",
                age: animalData?.age || "N/A",
                sex: animalData?.sex || "N/A",
                location: animalData.location,
                animalType: application.animalType,
                message: application.message,
                status: application.status,
                submitted: application.createdAt
            })
        }))

        res.status(200).json({applications: formattedApplications})

    } catch (error) {
        console.error(error)
        next(error)
    }
}

const updateStatus = async (req, res, next) => {
  try {
    const { status } = req.body
    const { id } = req.params

    if (!["approved", "rejected"].includes(status)) {
      const error = new Error("Invalid status value")
      error.statusCode = 400
      throw error
    }

    const application = await Application.findByIdAndUpdate(
      id,
      { status },
      { new: true, runValidators: true }
    )

    if (!application) {
      const error = new Error("Application not found")
      error.statusCode = 404
      throw error
    }

    res.status(200).json({
      message: `Application ${status}`,
      application
    })

  } catch (error) {
    next(error)
  }
}

module.exports = { postApplication, getMyApplications, getAllApplications, updateStatus}