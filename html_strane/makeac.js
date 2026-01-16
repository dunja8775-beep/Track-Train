let form = document.querySelector('form');
form.addEventListener("submit", AccSetUp);

function AccSetUp(event){
    
    console.log("peavim acc");
    let form_data = new FormData(form);
    let data = Object.fromEntries(form_data);
    korisnikCheck(data, korisnikMakeAcc)
    event.preventDefault();
}

function korisnikCheck(data, Callback) {
        const korisnici = fetch('http://localhost:4130/api/korisnici').then(res=>res.clone().json())
        korisnici.then(function(result) {
            for(x in result)
            {
                console.log(result[x]);
                if(JSON.stringify(result[x]['ime']) == JSON.stringify(data['ime']) && JSON.stringify(result[x]['ime']) == JSON.stringify(data['ime'])) {
                    console.log("nadjen");
                    alert("KORISNIK VEC POSTOJI");
                    console.log("KORISNIK VEC POSTOJI");
                    return 0;
                }
            }
            console.log("nenadjen");
            Callback(data);
        });
}

function korisnikMakeAcc(data)
{
     let jsonData = JSON.stringify(data);
    console.log("napravljen acc");
        fetch('http://localhost:4130/api/korisnici',{
        method : 'POST',
        headers : {
            'Content-Type' : 'application/json'
        },
        body: jsonData,
        }).then(res => res.json())
        .catch(err => console.log(err));
        
        let data_params = new URLSearchParams();
        data_params.append("data", JSON.stringify(data));

        location.href = "./main.html?" + data_params;
}