const mongo = require('mongoose');
const mySchema = mongo.Schema({
    name: String,
    email: String,
    file: String
})
const model = mongo.model('users', mySchema);
module.exports = model;