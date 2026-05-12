const User = require("../models/userModel");



// GET ALL USERS
async function getAllUsers(req,res){

    const users = await User.find({});

    return res.render("users",{
        users
    });

}



// CREATE USER
async function createUser(req,res){

    const {
        name,
        email,
        department,
        salary,
        designation
    } = req.body;

    await User.create({
        name,
        email,
        department,
        salary,
        designation
    });

    return res.redirect("/users");

}



// DELETE USER
async function deleteUser(req,res){

    const id = req.params.id;

    await User.findByIdAndDelete(id);

    return res.redirect("/users");

}



// UPDATE USER
async function updateUser(req,res){

    const id = req.params.id;

    await User.findByIdAndUpdate(id,{

        name:req.body.name,
        email:req.body.email,
        department:req.body.department,
        salary:req.body.salary,
        designation:req.body.designation

    });

    return res.redirect("/users");

}


module.exports = {
    getAllUsers,
    createUser,
    deleteUser,
    updateUser
}