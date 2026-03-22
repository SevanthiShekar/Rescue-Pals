const parseJSONFields = (req, res, next) => {
    try {
        Object.keys(req.body).forEach(key => {
            try {
                req.body[key] = JSON.parse(req.body[key])
            } catch {
                // leave normal strings as-is
            }
        })
        next()
    } catch (error) {
        next(error)
    }
}

module.exports = parseJSONFields