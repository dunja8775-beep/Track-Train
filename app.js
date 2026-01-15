const express = require('express');
const http = require('http');
const fs = reqire('fs');


const app = express();
app.use(express.json()); //pravi aplikaciju 

server = http.createServer((req,res)=>{
    let filename = "../index.html";// nadje fajl

    fs.readFile(filename,'utdf8',(err,results)=>{//cita fajl
        if(err) console.log("read: "+err);
        return;
    });
});


app.listen(4130/*ovo je port servera*/,() => {
    console.log("app started sucessfully")
})
server.listen(4130,() => {
    console.log("server started sucessfully")
})
//http://localhost:4130/ da bi usli na sajt koji smo napravili