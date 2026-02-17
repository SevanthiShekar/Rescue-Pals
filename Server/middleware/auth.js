const jwt = require("jsonwebtoken")

const authenticateUser = (req, res, next) => {
    try {
        // console.log("Request Cookies: ",req.cookies)
        const token = req.cookies.token;
        // console.log("Token from Cookie: ", token)
        if (!token) 
        {
            const error = new Error("Unauthorized HTTP. Token Not Provided")
            error.statusCode = 401;
            throw error;
        }

        const decoded = jwt.verify(token, process.env.JWT_SECRET_KEY);
        // console.log("Decoded From Cookie: ",decoded)
        req.user = decoded; 
        next();

    } catch (error) {
        console.error(error)
        next(error) 
    }
}

const authorizeAdmin = (req, res, next) => {
    try {
        // console.log("Request Cookies: ",req.cookies)
        const token = req.cookies.token;
        // console.log("Token from Cookie: ", token)
        if (!token) 
        {
            const error = new Error("Unauthorized HTTP. Token Not Provided")
            error.statusCode = 401;
            throw error;
        }

        const decoded = jwt.verify(token, process.env.JWT_SECRET_KEY);
        // console.log("Decoded From Cookie: ",decoded)
        // req.user = decoded; 
        if(!decoded.isAdmin)
        {
            // console.log(`${decoded.name} is ${decoded.isAdmin}`)
            const error = new Error("Unauthorized to access this page.")
            error.statusCode = 403;
            throw error;
        }

        //if admin, next is called
        // console.log(`${decoded.name} is ${decoded.isAdmin}`)
        next();

    } catch (error) {
        console.error(error)
        next(error) 
    }
}

module.exports = {authenticateUser, authorizeAdmin}