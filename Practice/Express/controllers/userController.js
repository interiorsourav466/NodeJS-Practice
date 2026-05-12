const { model } = require("mongoose");
const User = require("../models/userModel");

async function handleGetAllUser(req, res) {
  const allDbUsers = await User.find({});
  return res.json(allDbUsers);
}

async function handleGetUserById(req, res) {
  try {
    const user = await User.findById(req.params.id);

    if (!user) {
      return res.status(404).json({ msg: "User not found" });
    }

    res.json(user);
  } catch (err) {
    res.status(400).json({
      msg: "Invalid ID",
    });
  }
}
async function handleUpdateUserById(req, res) {
  await User.findByIdAndUpdate(req.params.id, { last_name: "Changed" });
  return res.json({ status: "success" });
}
async function handleDeleteUserById(req, res) {
  await User.findByIdAndDelete(req.params.id);
  return res.json({ status: "success" });
}
async function handleCreateNewUserById(req, res) {
  try {
    const body = req.body;

    if (
      !body.first_name ||
      !body.last_name ||
      !body.gender ||
      !body.job_title ||
      !body.email
    ) {
      return res.status(400).json({ msg: "All fields required" });
    }

    const result = await User.create(body)

    return res.status(201).json({
      msg: "User created",
      user: result,
      id: result._id,
    }); 
  } catch (err) {
    console.log(err);
    res.status(500).json({ msg: "Error" });
  }
}
module.exports = {
  handleGetAllUser,
  handleGetUserById,
  handleUpdateUserById,
  handleDeleteUserById,
  handleCreateNewUserById,
};
