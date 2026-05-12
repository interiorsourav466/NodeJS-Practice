const express = require('express');
const path = require('path');
const app = express();

app.get('/', (req, res) => {
    res.send("Hello World");
});

app.get('/html', (req, res) => {
    res.send(`<h1>Welcome to Express</h1>`);
});
app.get('/json', (req, res) => {
    res.json({
        name: "Sourav",
        age: 25,
        city: "Kolkata"
    });
});

app.get('/home', (req, res) => {
    const dir = path.resolve();
    const url = path.join(dir, './index.html');
    res.sendFile(url);
});
const myobj = {
    name: "Sourav",
    age: 25,
    city: "Kolkata"
}
app.get('/ejsfile', (req, res) => {
    const name = "Sourav";
    res.render("index.ejs", { name, myobj });
})
app.listen(4500, () => {
    console.log("Server is running on port 4500");
})