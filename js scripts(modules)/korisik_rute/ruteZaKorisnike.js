const express = require('express');
const router = express.Router();

const {
    getAllKorisnici,
    createKorisnik,
    updateKorisnik,
    deleteKorisnik,
    getKorisnikById
} = require('../korisnik_controles/fjeZaKorisnike');


router.route('/').get(getAllKorisnici).post(createKorisnik)
router.route('/:id').get(getKorisnikById).put(updateKorisnik).delete(deleteKorisnik);

module.exports = router;