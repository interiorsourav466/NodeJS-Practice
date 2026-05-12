const http = require('http');
const MyServer = http.createServer((req, res) => {
    if (req.url === '/') {
        res.write("Hello from FirstCls");
        res.end();
    } else if (req.url === '/about') {
        res.write("This is the about page of FirstCls");
        res.end();
    }
});
const MyPort = 4500
MyServer.listen(MyPort, () => {
    console.log(`Server is running on port ${MyPort}`);
});