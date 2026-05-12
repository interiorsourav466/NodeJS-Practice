const express = require("express");

const multer = require("multer"); //middleware
const cloudinary = require("cloudinary").v2;
const path = require("path");
const cors = require("cors"); //connects frontend & backend
const app = express();
app.use(express.json());
app.use(cors());

require("./Database/index");

app.get("/", (req, res) => {
    res.render("index.ejs");
});

//********multer ******/
const storage = multer.diskStorage({
    //file will be saved on the(computer)
    destination: "public", //When the file is uploaded, it will be saved inside the public folder.
    filename: function(req, file, cb) {
        const uniqueSuffix = Date.now() + path.extname(file.originalname);
        cb(null, file.fieldname + "-" + uniqueSuffix);
    },
});
const upload = multer({ storage: storage });

app.post("/upload", upload.single("image"), async function(req, res, next) {
    const file = await req.file.path;

    const cloudinaryResult = await cloudinary.uploader.upload(file, {
        folder: "IMG18",
    });
});

////form api///////////////////////
const MyUser = require("./model/schema");

app.post("/formsend", (req, res) => {
    MyUser.create(req.body)
        .then((user) => res.json(user))
        .catch((error) => res.jsob(error));
});

//show data///////
app.get("/alluser", (req, res) => {
    MyUser.find({}) //show all users on database
        .then((user) => res.json(user))
        .catch((error) => res.json(error));
});

// delete user ---
// Use .delete to match axios.delete
app.delete("/deleteuser/:id", (req, res) => {
    const userid = req.params.id;
    MyUser.findByIdAndDelete({ _id: userid })
        .then((user) => res.json(user))
        .catch((error) => res.json(error));
});


// Edite Section ----------------
app.get("/edituser/:id", (req, res) => {
    const userid = req.params.id;
    MyUser.findById({ _id: userid })
        .then((user) => res.json(user))
        .catch((error) => res.json(error));
});

// Edite sction
app.put("/update/:id", (req, res) => {
    const userid = req.params.id;
    MyUser.findByIdAndUpdate({ _id: userid }, {
            name: req.body.name,
            email: req.body.email,
            password: req.body.password,
        }, )
        .then((user) => res.json(user))
        .catch((error) => res.json(error));
});

app.listen(4500, () => {
    console.log("running successfully");
});