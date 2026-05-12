const express = require("express");
const { connectMondoDb } = require("./connection");

const { logReqRes } = require("./middlewares");

const userRouter = require("./Routes/router")

const app = express();
const PORT = 5000;
app.use(express.json());

connectMondoDb("mongodb+srv://sourav:123@cluster0.um4rmpv.mongodb.net/project01");

app.use(express.urlencoded({ extended: false }));

app.use(logReqRes("log.txt"));


app.use("/api/users", userRouter)

app.listen(PORT, () => {
    console.log(`Server Started ${PORT}`);
});