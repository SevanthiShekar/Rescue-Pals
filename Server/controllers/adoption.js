const getCollection = require("../utils/adoptionHelpers")

const getAnimalData = async (req, res, next) => {
        try {
            // console.log(req.params)
            const collection = getCollection(req.params.type)

            // const data = await collection.findOne({});
            // console.log(req.params.id)
            
            let query = collection.find(
                {},
                {name:1, age:1, breed:1, sex:1, species:1, personality:1, location:1, images:1}
            )

            //limit is present? then method chain limit else return all
            if(req.query.limit){
                query = query.limit(Number(req.query.limit))
            }

            let data = req.params.id
                ? await collection.findOne({_id: req.params.id})
                : await query

            if(!data || data.length === 0)
            {
                const error = new Error(`No Data Found`)
                error.statusCode = 404
                throw error
            }
            // console.log(data)
            res.status(200).json({message: "Fetched Adoption Data Successfully", data})
            
        } catch (error) {
            console.error(error)
            next(error)
        }
}

module.exports = getAnimalData