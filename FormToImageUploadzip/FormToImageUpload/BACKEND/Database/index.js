const mongo = require("mongoose");
const dbconnected = mongo
    .connect("mongodb+srv://sourav:123@cluster0.um4rmpv.mongodb.net/formimage18")
    .then(() => {
        console.log("connected");
    })
    .catch(() => {
        console.log("error");
    });

module.exports = dbconnected;