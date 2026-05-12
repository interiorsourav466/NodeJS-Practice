const express=require("express")
const app=express();
const mongoose=require("mongoose")

const PORT=8000;
app.use(express.json())


mongoose.connect("mongodb+srv://sourav:123@cluster0.um4rmpv.mongodb.net/test")
.then(()=>console.log("Mongodb Connected")
).catch((err)=>console.log("Error",err)
)
const userSchema=new mongoose.Schema({
  first_name:{
    type:String,
    required:true,
  },
  last_name:{
    type:String,
    required:true,
  },
  email:{
    type:String,
    required:true,
    unique:true
  },
  gender:{
    type:String,
    required:true,
  },
  job_title:{
    type:String,
    required:true,
  },
})
const User=mongoose.model("users",userSchema)
app.use(express.urlencoded({extented:true}))
app.get("/users",async(req,res)=>{
  const users=await User.find({})
  const html=`
  <ul>
    ${users.map((user)=>`<li>${user.first_name} - ${user.email}</li>`)}
  </ul>
  `
  return res.send(html)
})

app.get("/api/users",async (req,res)=>{
  const users=await User.find({});
  return res.status(200).json(users);
})

app.route("/api/users/:id")
.get(async(req,res)=>{
  const user=await User.findById(req.params.id)
  if(!user){
    return res.status(404).json({msg:"User not found"})
  }
  return res.status(200).json(user);
})
.put(async(req,res)=>{
  const user=await User.findByIdAndUpdate(req.params.id,req.body,{returnDocument:"after"})
  return res.status(200).json({msg:"update succesfully"})
})
.put(async(req,res)=>{
  const user=await User.findByIdAndUpdate(req.params.id,req.body,{returnDocument:"after"})
  return res.status(200).json({msg:"update succesfully"})
})
.delete(async(req,res)=>{
  const user=await User.findByIdAndDelete(req.params.id)
  if(!user){
    return res.status(404).json({msg:"User not found"})
  }
  return res.status(200).json({msg:"Delete successfully"})
})

app.post("/api/users",async(req,res)=>{
  const body=req.body;
  try{
    if(!body.first_name ||
      !body.last_name ||
      !body.gender ||
      !body.email ||
      !body.job_title){
        return res.status(400).json({msg:"All fields are required"})
      }
      const result=await User.create(body);
      return res.status(201).json({msg:"Create successfully"})
  }catch(err){
    console.log("Error",err);
    
  }
})
app.listen(PORT,()=>{
  console.log(`Server started at ${PORT}`);
})
