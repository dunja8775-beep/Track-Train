const express = require('express');
const http = require('http');
const fs = require('fs');
const path = require('path');

const ruteZaKorisnike = require('./js scripts(modules)/korisik_rute/ruteZaKorisnike');

const pathToFrontPage = path.join(__dirname, "./pocetna_str");

// set up za aplikaciju u kojoj su fajlovi
const app = express();

app.use(express.json()); //pravi aplikaciju 

app.use('/api/korisnici',ruteZaKorisnike);

app.use(express.static(pathToFrontPage));



app.listen(4130,() => {
    console.log("server started sucessfully")
})


//node app.js
//http://localhost:4130/ da bi usli na sajt koji smo napravili