const express = require("express")
const bodyparser = require("body-parser")
const router = require("./routes/index")

const app = express()
require("dotenv").config()

require("./config/db")
app.use(bodyparser.json())

app.use("/api/v1", router)

const PORT = process.env.PORT || 5500

app.listen(PORT, () => {
    console.log("Server is running on", PORT);

})