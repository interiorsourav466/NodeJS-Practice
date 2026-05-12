const joi = require("joi")

const userRegistrationValid = (req, res, next) => {
    const mySchema = joi.object({
        name: joi.string().min(4).max(100).required(),
        email: joi.string().max(100).required(),
        password: joi.string().required()
    })
    const { error } = mySchema.validate(req.body)
    console.log("hello");

    if (error) {
        return res.status(400).json({
            message: "Not Valid Input Field"
        })
    }
    next()
}

const userLoginValid = (req, res, next) => {
    const mySchema = joi.object({
        name: joi.string().min(4).max(100).required(),
        email: joi.string().max(100).required(),
        password: joi.string().max(100).required()
    })
    const { error } = mySchema.validate(req.body)
    if (error) {
        return res.status(400).json({
            message: "Not Valid Input Field"
        })
    }
    next()
}
module.exports = {
    userLoginValid,
    userRegistrationValid
}