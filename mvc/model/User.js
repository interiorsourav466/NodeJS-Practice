const mongo = require('mongoose');
const mydb = new mongo.Schema({
    name: String,
    email: String,
    message: String
})
const User = mongo.model('User', mydb);
module.exports = User;