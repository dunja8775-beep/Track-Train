let form = document.querySelector('form');
form.addEventListener("submit", AccSetUp);

function AccSetUp(event){
    
    console.log("peavim acc");
    let form_data = new FormData(form);
    let data = Object.fromEntries(form_data);
    korisnikCheck(data)
    event.preventDefault();
}

function korisnikCheck(data) {
        const korisnici = fetch('http://localhost:4130/api/korisnici').then(res=>res.clone().json())
        korisnici.then(function(result) {
            for(x in result)
            {
                console.log(JSON.stringify(data));
                console.log(result[x]);
                if(JSON.stringify(result[x]['ime']) == JSON.stringify(data['ime']) && JSON.stringify(result[x]['pass']) == JSON.stringify(data['pass'])) {
                    console.log("nadjen");
                    data = result[x];
                    console.log(JSON.stringify(data));
                    let data_params = new URLSearchParams();
                    data_params.append("data", JSON.stringify(data));

                    location.href = "./main.html?" + data_params;

                    return 0;
                }
            }
            console.log("nenadjen");
            alert("KORISNIK NE POSTOJI");
            console.log("KORISNIK NE POSTOJI");
        });
}