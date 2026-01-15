const express = require('express');
const http = require('http');
const fs = require('fs');
const path = require('path');

const pathToFrontPage = path.join(__dirname, "./pocetna_str");

const app = express();

app.use(express.json()); //pravi aplikaciju 

app.use(express.static(pathToFrontPage));

app.listen(4130,() => {
    console.log("server started sucessfully")
})
//http://localhost:4130/ da bi usli na sajt koji smo napravili