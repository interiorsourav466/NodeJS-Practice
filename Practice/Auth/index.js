const express=require("express");
const app=express();
const connectedDb=require("./connectDb")
const urlRoute=require("./routes/urlRoutes")
const staticRouter=require("./routes/staticRouter")
const URL=require("./model/urlModels")
const path=require("path")
const port=8000

connectedDb("mongodb+srv://sourav:123@cluster0.um4rmpv.mongodb.net/test").then(()=>console.log("MongoDb connected")
)
app.set("view engine","ejs")
app.set("views",path.resolve("./views"))
app.use(express.json())
app.use(express.urlencoded({extended:true}))


app.use("/url",urlRoute)
app.use("/",staticRouter)
app.listen(port,()=>{
    console.log(`Server started at ${port}`);
    
})