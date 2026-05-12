const express=require("express")

const router=express.Router()
const{ getDeleteUserByID,
    getUpdateUserByID,
    getUserByID,
    allUser,
    createUser,
}=require("../controller/userController")
    


router.route("/").get(allUser).post(createUser)

router.route("/:id")
.get(getUserByID)
.patch(getUpdateUserByID)
.put(getUpdateUserByID)
.delete(getDeleteUserByID)

module.exports=router