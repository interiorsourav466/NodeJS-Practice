const express = require("express")
const mongo = require("mongoose")
const app = express()
app.use(express.urlencoded({ extended: true }))

mongo.connect("mongodb+srv://sourav:123@cluster0.um4rmpv.mongodb.net/", {
    dbName: "FormSendDB"
}).then(() => {
    console.log("Database connected successfully");
}).catch((err) => {
    console.log(err);
})
const UserModel = require("./db/model")
app.get("/form", (req, res) => {
    res.render("index.ejs")
})
app.post("/formsend", async(req, res) => {
    const result = await UserModel.create(req.body)
    res.json({
        message: "Data received successfully",
        data: result
    })
})
app.get("/getuser", async(req, res) => {
    const users = await UserModel.find()
    res.json({
        message: "Users fetched successfully",
        data: users
    })
})
app.listen(4500, () => {
    console.log("Server is running on 4500 port");

})