const express=require("express")
const bodyperser=require("body-parser");
const router = require("./routes");
require("dotenv").config()
require("./config/db")
const app=express();


app.use(bodyperser.json())
app.use("/api/v1",router)

const my_port=process.env.PORT  || 5600

app.listen(my_port,()=>{
    console.log("server is running on",my_port);
    
})