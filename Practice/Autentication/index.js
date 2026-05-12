const express = require("express");

const app = express();

const connectDb = require("./connection");

// const userRouter = require("./routes/userRouter");

const authRouter = require("./Routes/authRoutes");

app.use(express.json());


// database
connectDb("mongodb+srv://sourav:123@cluster0.um4rmpv.mongodb.net/test")
.then(()=> console.log("MongoDB Connected"));


// routes


app.use("/api/auth", authRouter);


app.listen(8000,()=>{
    console.log("Server started");
});