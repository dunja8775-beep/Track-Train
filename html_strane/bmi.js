let form = document.querySelector('form');
form.addEventListener("submit", napraviAcc);

function izracunajBMI() {
    const visina = document.getElementById("visina").value;
    const tezina = document.getElementById("tezina").value;

    const rezultat = document.getElementById("bmiRezultat");
    const motivacija = document.getElementById("bmiMotivacija");
    const linija = document.getElementById("bmiLinija");

    if (!visina || !tezina) {
        rezultat.textContent = "Molimo unesite visinu i težinu.";
        motivacija.textContent = "";
        return;
    }
    //asdadsa
    const visinaM = visina / 100;
    const bmi = (tezina / (visinaM * visinaM)).toFixed(1);

    let status = "";
    let motiv = "";
    let minBMI = 15;
    let maxBMI = 40;

    if (bmi < 18.5) {
        status = "Pothranjenost";
        motiv = "Fokusiraj se na jačanje i postepeno povećanje telesne mase.";
    } else if (bmi < 25) {
        status = "Normalna telesna težina";
        motiv = "Odličan balans! Nastavi sa doslednim treninzima.";
    } else if (bmi < 30) {
        status = "Prekomerna telesna težina";
        motiv = "Mali koraci prave veliku razliku. Nastavi dalje.";
    } else {
        status = "Gojaznost";
        motiv = "Svaki početak je pobeda. Track&Train je uz tebe.";
    }

    /* PRECIZNA POZICIJA (linearno mapiranje) */
    let procenat = ((bmi - minBMI) / (maxBMI - minBMI)) * 100;
    procenat = Math.max(0, Math.min(100, procenat));

    linija.style.left = procenat + "%";
    linija.style.display = "block";

    rezultat.textContent = `Vaš BMI je ${bmi} — ${status}`;
    motivacija.textContent = motiv;
}

function napraviAcc(event){
    event.preventDefault();

    let form_data = new FormData(form);
    let data = Object.fromEntries(form_data);
    let jsonData = JSON.stringify(data);

    fetch('http://localhost:4130/api/korisnici',{
        method : 'POST',
        headers : {
            'Content-Type' : 'application/json'
        },
        body: jsonData,
    }).then(res => res.json())
    .then(result => console.log(result))
    .catch(err => console.log(err));

    izracunajBMI();
}