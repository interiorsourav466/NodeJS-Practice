const User = require("../models/model")

async function handleGetAllUsers(req, res) {
    const allDbUsers = await User.find({});
    return res.json(allDbUsers);
}
async function handleGetUsersById(req, res) {
    const user = await User.findById(req.params.id);
    if (!user) return res.status(404).json({ error: "user not found" });
    return res.json(user);
}
async function handleUpdateUsersById(req, res) {
    await User.findByIdAndUpdate(req.params.id, { lastName: "Changed" });
    return res.json({ status: "Success" });
}
async function handleDeleteUsersById(req, res) {
    await User.findByIdAndDelete(req.params.id);
    return res.json({ status: "success" });
}
async function handleCreateUsersById(req, res) {
    const body = req.body;
    if (!body ||
        !body.first_name ||
        !body.last_name || 
        !body.email ||
        !body.gender ||
        !body.job_title
    ) {
        return res.status(400).json({ msg: "All fields are required" });
    }

    try {
        const result = await User.create({
            firstName: body.first_name,
            lastName: body.last_name,
            email: body.email,
            gender: body.gender,
            jobTitle: body.job_title,
        });

        return res.status(201).json({
            message: "User created successfully",
            user: result,
            id: result._id
        });
    } catch (error) {
        return res.status(500).json({
            message: "Error creating user",
            error: error.message,
        });
    }
}
module.exports = {
    handleGetAllUsers,
    handleGetUsersById,
    handleUpdateUsersById,
    handleDeleteUsersById,
    handleCreateUsersById,
};