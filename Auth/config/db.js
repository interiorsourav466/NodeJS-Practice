const mongo = require("mongoose")
const url = process.env.DB_URL
mongo.connect(url).then(() => {
    console.log("DB Connected");
}).catch((err) => {
    console.log(err);

})