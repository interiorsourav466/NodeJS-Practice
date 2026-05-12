const express = require("express")
const mongo = require("mongoose")
const cors = require("cors")

const app = express()
app.use(cors())
app.use(express.json())

mongo.connect("mongodb+srv://sourav:123@cluster0.um4rmpv.mongodb.net/", {
    dbName: "frontend"
}).then(() => {
    console.log("DB connected");
})
const User = require("./model/db")
app.post("/senddata", (req, res) => {
    User.create(req.body)
        .then((user) => res.json(user))
        .catch((err) => res.json(err))
})
app.get("/getuser", (req, res) => {
    User.find({})
        .then((user) => res.json(user))
        .catch((err) => res.json(err))
})
app.delete("/deleteuser/:id", (req, res) => {
    const id = req.params.id;
    User.findByIdAndDelete({ _id: id })
        .then((user) => res.json(user))
        .catch((err) => res.json(err))
})

app.get("/getedit/:id", (req, res) => {
    const id = req.params.id;
    User.findById({ _id: id })
        .then((user) => res.json(user))
        .catch((err) => res.json(err))
})
app.put("/update/:id", (req, res) => {
    const id = req.params.id;
    User.findByIdAndUpdate({ _id: id }, {
            name: req.body.name,
            email: req.body.email,
            password: req.body.password
        })
        .then((user) => res.json(user))
        .catch((err) => res.json(err))
})
app.listen(5500, () => {
    console.log("Server is start from 4500 port");

})