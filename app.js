const express = require('express');
const http = require('http');
const fs = require('fs');
const path = require('path');

const ruteZaKorisnike = require('./js scripts(modules)/korisik_rute/ruteZaKorisnike');

const pathToFrontPage = path.join(__dirname, "./html_strane");

// set up za aplikaciju u kojoj su fajlovi
const app = express();

app.use(express.json()); //pravi aplikaciju 

app.use('/api/korisnici',ruteZaKorisnike);

app.use(express.static(pathToFrontPage));

app.listen(4130,() => {console.log("server started sucessfully")});

const admin = {
    ime: "admin",
    pass: "SJZ123",
    pol: "MI",
    tezina: "69",
    visina: "173",
    godine: "68",
    br_treninga: "4",
    tr_vreme: "2"
};

fetch('http://localhost:4130/api/korisnici',{
        method : 'POST',
        headers : {
            'Content-Type' : 'application/json'
        },
        body: JSON.stringify(admin),
});

//node app.js
//http://localhost:4130/ da bi usli na sajt koji smo napravili