const express = require('express');
const bodyparser = require('body-parser');
const app = express();
app.use(bodyparser.json());

//application middleware
// app.use((req, res, next) => {
//     console.log('Application-level middleware executed');
//     console.log("Date", new Date());
//     console.log(req.method);
//     next();
// });
function validate(req, res, next) {
    const { name, email, number } = req.body;
    if (name && email && number) {
        next()
    }
}
app.post("/user", validate, (req, res) => {
    res.send("Ok");
});
app.use(express.static('public'));


app.listen(4500, () => {
    console.log('Server is running on port 4500');
});