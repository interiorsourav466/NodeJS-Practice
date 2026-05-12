const express = require("express");
const router = express.Router();
const {
    handleGetAllUsers,
    handleGetUsersById,
    handleUpdateUsersById,
    handleDeleteUsersById,
    handleCreateUsersById,
} = require("../controller/controller");


router.route("/")
    .get(handleGetAllUsers)
    .post(handleCreateUsersById)

router
    .route("/:id")
    .get(handleGetUsersById)
    .patch(handleUpdateUsersById)
    .delete(handleDeleteUsersById);


module.exports = router;