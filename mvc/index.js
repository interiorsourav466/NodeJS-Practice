const express = require('express');
const mongo = require('mongoose');
const { sendData } = require('./controller/user');
const app = express();

app.use(express.urlencoded({ extended: true }));

mongo.connect("mongodb+srv://sourav:123@cluster0.um4rmpv.mongodb.net/", {
    dbName: "egjgen07mvc"
}).then(() => {
    console.log("Db connected");
})
app.get("/", (req, res) => {
    res.render('index.ejs')
})
app.post("/formsend", sendData)


app.listen(4500, () => {
    console.log("Server is running on port 4500");
});