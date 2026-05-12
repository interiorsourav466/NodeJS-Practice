const express = require("express");
const mongoose = require("mongoose");
const path = require("path");
const connectDB=require("./connectDb")
const userRoutes = require("./routes/userRoutes");

const app = express();

connectDB("mongodb+srv://sourav:123@cluster0.um4rmpv.mongodb.net/test")
.then(()=>console.log("MongoDB Connected"));

app.set("view engine","ejs");
app.set("views", path.resolve("./views"));

app.use(express.json());
app.use(express.urlencoded({extended:true}));

app.use("/users", userRoutes);

app.listen(8000,()=>{
    console.log("Server Started");
});