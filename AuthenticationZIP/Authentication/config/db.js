const mongo=require("mongoose")
const db=mongo.connect(process.env.MY_DbURL).then(()=>{
    console.log("db connected");
    
}).catch((err)=>{
    console.log("not connected",err);
    
})
