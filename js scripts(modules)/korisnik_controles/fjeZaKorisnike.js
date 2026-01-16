const korisnici = [];

const getAllKorisnici = (req,res) =>{
    res.json(korisnici);
};

const createKorisnik = (req,res) =>{
    const newKorisnik = req.body;
    korisnici.push(newKorisnik);
    res.status(201).json(newKorisnik);
};

const updateKorisnik = (req,res) =>{
    const id = req.params.id;
    korisnici[id] = req.body;
    res.json(korisnici[id]);
};

const deleteKorisnik = (req, res) => {
  const id = req.params.id;
  const deleteKorisnik = korisnici[id];
  const korisnici = korisnici.filter((_,index)=>index != id)
  res.json(deleteKorisnik);
};

const getKorisnikById = (req,res)=>{
  const id = req.params.id;
  res.json(korisnici[id]);
}



module.exports = {
  getAllKorisnici,
  createKorisnik,
  updateKorisnik,
  deleteKorisnik,
  getKorisnikById
};