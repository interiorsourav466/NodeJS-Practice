const express = require("express");

const router = express.Router();

const {
    getAllUsers,
    createUser,
    deleteUser,
    updateUser
} = require("../controller/userController");



router.get("/", getAllUsers);

router.post("/add", createUser);

router.post("/delete/:id", deleteUser);

router.post("/update/:id", updateUser);


module.exports = router;