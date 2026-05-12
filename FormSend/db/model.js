const mongo = require('mongoose');
const userSchema = new mongo.Schema({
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
const MyModel = mongo.model('users', userSchema);

module.exports = MyModel;