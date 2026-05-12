const express = require("express")
const { userRegistrationValid, userLoginValid } = require("../utils/userValid")
const { registration, loginUser} = require("../userController/userController")
const router = express.Router() //create route

router.get("/", (req, res) => {
    res.json({
        message: "done"
    })
})

router.post("/registration", userRegistrationValid,registration)

router.post("/login", userLoginValid, loginUser)

module.exports = router