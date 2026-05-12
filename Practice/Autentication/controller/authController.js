const bcrypt = require("bcrypt");

const jwt = require("jsonwebtoken");

const User = require("../model/authModel");



// SIGNUP
const signupUser = async(req,res)=>{

    try{

        const body = req.body;

        // hash password
        const hashedPassword = await bcrypt.hash(
            body.password,
            10
        );

        // create user
        const user = await User.create({

            first_name: body.first_name,
            last_name: body.last_name,
            email: body.email,
            gender: body.gender,
            jobTitle: body.jobTitle,

            password: hashedPassword

        });

        return res.status(201).json({
            msg:"Signup successful"
        });

    }catch(err){

        return res.status(500).json({
            error:err.message
        });

    }

}



// LOGIN
const loginUser = async(req,res)=>{

    try{

        const {email,password} = req.body;

        // check user
        const user = await User.findOne({email});

        if(!user){
            return res.status(404).json({
                msg:"User not found"
            });
        }

        // compare password
        const isMatch = await bcrypt.compare(
            password,
            user.password
        );

        if(!isMatch){
            return res.status(400).json({
                msg:"Invalid password"
            });
        }

        // generate JWT token
        const token = jwt.sign(
            {
                id:user._id,
                email:user.email
            },
            "SECRET_KEY",
            {
                expiresIn:"1d"
            }
        );

        return res.json({
            msg:"Login successful",
            token
        });

    }catch(err){

        return res.status(500).json({
            error:err.message
        });

    }

}


module.exports = {
    signupUser,
    loginUser
}