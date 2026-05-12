const mongo = require("mongoose")
const MySchema = mongo.Schema({
    name: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true
    },
    password: {
        type: String,
        required: true
    }
})
createAt: {
    type: Date,
    default: Date.now
}

const mymodel = mongo.model("Users", MySchema)
module.exports = mymodel