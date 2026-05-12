const bcrypt=require("bcrypt")
const mymodel=require("../model/userModel")
const { get } = require("mongoose")
jwt=require("jsonwebtoken")

module.exports={
    registration:async(req,res)=>{
        const usermodel=mymodel(req.body)
        usermodel.passwrod=await bcrypt.hash(req.body.passwrod,10)
        try{
        usermodel.save()
        return res.status(201).json({
            message:"Success"
        })
    }
    catch(err){
         return res.status(500).json({
            message:"err"
        })
    }
    },
    loginUser:async(req,res)=>{
        // check email
        // compare passwrod
        // jwt token
        // response client
        const user= await mymodel.findOne({email:req.body.email})
        if(!user){
            return res.status(500).json({
                message:"email not found"
            })
        }
        const isPassword=await bcrypt.compare(req.body.password,user.password)
        if(!isPassword){
            return res.status(500).json({
                message:"password not match"
            })
        }
        // token create
        const tokenObejct={
            id:user._id,
            name:user.name,
    }
    const jstoken=jwt.sign(tokenObejct,process.env.JWT_SECRET_KEY,{expiresIn:"1d"})
    return res.status(200).json({
        message:"login success",
        token:jstoken,
    })
    
},catch(err){
    return res.status(500).json({
        message:"err"
    })
},
ensureAuthenticated: async(req,res,next)=>{
    if(!req.headers.authorization){
        return res.status(401).json({
            message:"unauthorized"
        })
    }
},
getUser:async(req,res)=>{
    try{
       const user= await mymodel.find()
            return res.status(200).json({
                message:"get user",
                data:user
            })
    }
    catch(err){
        return res.status(500).json({
            message:"err"
        })
    }
}
}

