const http=require('http')
const fs=require("fs")

const server=http.createServer((req,res)=>{
    if(req.url==="/"){
        res.end("Home Page");
    }
    else if(req.url==="/about"){
        res.end("My name is sourav")
    }
    else if(req.url==="/contact"){
        res.end("My name is contact")
    }
    else if(req.url==="/address"){
        res.end("My name is address")
    }
    else{
        res.end("404 not found")
    }
})

server.listen(3000,()=>{
    console.log("Server started on port no 3000");
    
})
