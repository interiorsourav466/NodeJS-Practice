const express = require("express")
const { userRegistrationValid, userLoginValid } = require("../utils/userValide")

const router = express.Router()


router.get('/', (req, res) => {
    res.send("Hello")
})

router.post("/registration", userRegistrationValid, (req, res) => {
    console.log("Registration Successfully");
    res.json({
        message: "Registration Successfully"
    })
})
router.post("/login", userLoginValid, (req, res) => {
    console.log("Registration Successfully");
    res.json({
        message: "Login Successfully"
    })
})
module.exports = router