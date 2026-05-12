const express = require('express');
const cloudinary = require('cloudinary').v2;
const mongo = require('mongoose');
const multer = require('multer');
const path = require('path');
const app = express();
app.use(express.urlencoded({ extended: true }));


// DB Connection
mongo.connect('mongodb+srv://sourav:123@cluster0.um4rmpv.mongodb.net/', {
    dbName: "ImageUploadingDB"
}).then(() => {
    console.log('DB Connected');
})


// Configuration
cloudinary.config({
    cloud_name: 'dpi1tbgcz',
    api_key: '345284431983462',
    api_secret: '13iLS4nATOmGAqUuBpARbsfiOnc' // Click 'View API Keys' above to copy your API secret
});
const storage = multer.diskStorage({
    destination: "public/upload",
    filename: function(req, file, cb) {
        const uniqueSuffix = Date.now() + path.extname(file.originalname);
        cb(null, file.fieldname + '-' + uniqueSuffix)
    }
})

const upload = multer({ storage: storage })
const User = require('./db/Mydb');

app.get('/', (req, res) => {
    res.render('index.ejs');
})
app.post('/formsend', upload.single('file'), async function(req, res) {
    const file = await req.file.path

    const cloudinaryimg = await cloudinary.uploader.upload(file, {
        folder: "ImageUploadingFolder"
    })
    const mydata = await User.create({
        name: req.body.name,
        email: req.body.email,
        file: cloudinaryimg.secure_url
    });
    res.json({
        message: "Okay",
        myimg: file,
        mydata: mydata,
        cloudinaryimg: cloudinaryimg
    })
    console.log(mydata);

})

app.listen(4500, () => {
    console.log('Server is running on port 4500');
});