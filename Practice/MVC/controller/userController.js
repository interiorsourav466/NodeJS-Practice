const {User}=require("../model/userModel")
const allUser=async(req,res)=>{
    const user=await User.find({})
    return res.json(user)
}
const getUserByID=async(req,res)=>{
    const user=await User.findById(req.params.id);
    if(!user){
        return res.status(404).json({msg:"User not found"})
    }
    return res.json(user)
}
const getUpdateUserByID=async(req,res)=>{
    const user=await User.findByIdAndUpdate(req.params.id,req.body,{returnDocument:"after"});
    return res.json({msg:"Update Successfully"})
}
const getDeleteUserByID=async(req,res)=>{
    const user=await User.findByIdAndDelete(req.params.id);
    return res.json({msg:"Deleted Successfully"})
}
const createUser=async(req,res)=>{
    const body=req.body;
    const result=await User.create(body)
    return res.json({msg:"Created Successfully"})
}
module.exports={
    getDeleteUserByID,
    getUpdateUserByID,
    getUserByID,
    allUser,
    createUser,
}