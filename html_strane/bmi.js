var data_params = new URLSearchParams(window.location.search);
const data = JSON.parse(data_params.get("data"));

document.getElementById("ime_korisnika").innerHTML = data["ime"].toUpperCase();

function CheckHealth()
{
    izracunajBMI();
    izracunajDUV();
}

function izracunajBMI() {
    const visina = data["visina"];
    const tezina = data["tezina"];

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
    let procenat = ((bmi - minBMI + 2.75) / (maxBMI - minBMI)) * 100;
    procenat = Math.max(0, Math.min(100, procenat));

    linija.style.left = procenat + "%";
    linija.style.display = "block";

    rezultat.textContent = `Vaš BMI je ${bmi} — ${status}`;
    motivacija.textContent = motiv;
}

function izracunajDUV() {
    const tezina = data["tezina"];
    const br_tr = data["br_treninga"];
    const vr_tr = data["br_treninga"];
    const kg = data["tezina"];
    const visina = data["visina"];


    const rezultat = document.getElementById("duvRezultat");
    //asdadsa
    const DUV = 0.033 * kg + (br_tr * 0.7 * vr_tr) / 7;
    rezultat.textContent = DUV.toFixed(2) +" litara";
}

function korisnikDelete(id){
    fetch("http://localhost:4130/api/korisnici/"+id, { method: "DELETE"}).then(response => {console.log(response.status); });
}

CheckHealth();