const express = require("express");

const router = express.Router();
const { 
  handleGetAllUser,
   handleGetUserById,
   handleUpdateUserById,
   handleDeleteUserById,
   handleCreateNewUserById
   } = require("../controllers/userController");

router.route("/")
.get(handleGetAllUser)
.post(handleCreateNewUserById);
router
  .route("/:id")
  .get(handleGetUserById)
  .patch(handleUpdateUserById)
  .delete(handleDeleteUserById);

 
module.exports = router;
