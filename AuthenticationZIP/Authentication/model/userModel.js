const { string } = require("joi")
const mongo=require("mongoose")
const mySchema=mongo.Schema({
    name:{
        type:String
    },
    email:{
        type:String
    },
    password:{
        type:String
    },
    createAt:{
        type:Date,
        default:Date.now
    }
}) 

const mymodel=mongo.model("users",mySchema)
module.exports=mymodel