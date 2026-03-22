const attachImages = (req, res, next) => {
    if (req.files && req.files.length > 0) {
        req.body.images = req.files.map(file => file.filename)
    }
    next()
}

module.exports = attachImages