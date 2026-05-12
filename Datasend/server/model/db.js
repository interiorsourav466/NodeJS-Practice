const mongo = require("mongoose")
const mySchema = new mongo.Schema({
    name: String,
    email: String,
    password: String
})
const mymodel = mongo.model("users", mySchema)

module.exports = mymodel