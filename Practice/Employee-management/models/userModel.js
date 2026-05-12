const mongoose=require("mongoose")

const employeeSchema = new mongoose.Schema({

    name:{
        type:String,
        required:true
    },

    email:{
        type:String,
        required:true,
        unique:true
    },

    department:{
        type:String
    },

    salary:{
        type:Number
    },

    designation:{
        type:String
    },

    joiningDate:{
        type:Date,
        default:Date.now
    }

})
const User = mongoose.model("Employee", employeeSchema);

module.exports = User;