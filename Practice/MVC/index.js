const express=require("express");
const connectDb=require('./connection')
const router=require("./routes/userRouter")
const app=express();
app.use(express.json())
connectDb("mongodb+srv://sourav:123@cluster0.um4rmpv.mongodb.net/test").then(()=>console.log("MongoDb Connected")
)

const port=8000;

app.use("/api/user",router)

app.listen(port,()=>{
    console.log(`Server started at ${port}`);
})
