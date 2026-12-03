const NACIONALIDADES_ACEPTADAS = [
    {key: 'AU', name: "Australia"},
    {key: 'BR', name: "Brasil"},
    {key: 'CA', name: "Canadá"},
    {key: 'CH', name: "Suiza"},
    {key: 'DE', name: "Alemania"},
    {key: 'DK', name: "Dinamarca"},
    {key: 'ES', name: "España"},
    {key: 'FI', name: "Finlandia"},
    {key: 'FR', name: "Francia"},
    {key: 'GB', name: "Reino Unido"},
    {key: 'IE', name: "Irlanda"},
    {key: 'IN', name: "India"},
    {key: 'IR', name: "Irán"},
    {key: 'MX', name: "México"},
    {key: 'NL', name: "Países Bajos"},
    {key: 'NO', name: "Noruega"},
    {key: 'NZ', name: "Nueva Zelanda"},
    {key: 'RS', name: "Serbia"},
    {key: 'TR', name: "Turquía"},
    {key: 'UA', name: "Ucrania"},
    {key: 'US', name: "Estados Unidos"},
];

window.onload = function() {
    const form=document.getElementsByTagName('form');
    const inputs = form[0].getElementsByTagName('input');
    const selects = form[0].getElementsByTagName('select');
    const labels = form[0].getElementsByTagName('label');
    for(let input of inputs){
        input.onfocus =resaltar;
        input.addEventListener('blur',noResaltar);

    }

    for(let select of selects){
        select.onfocus= resaltarDesresaltar;
        select.addEventListener('blur',noResaltar);
    }

    llenarNacionalidad();
    //form[0].onsubmit = enviar;
    form[0].onsubmit=enviar2;
}

function  llenarNacionalidad(){
    const nacionalidad = document.getElementById("nationality");
    for(let{key, name} of NACIONALIDADES_ACEPTADAS){
        const option = document.createElement("option");
        option.value = key;
        option.innerHTML = name;
        nacionalidad.appendChild(option);
    }
}

function resaltar(evento){
    evento.target.classList.add("selected");

    const labels = document.getElementsByTagName('label');

    resaltarLabels(labels, evento);
}

function noResaltar(evento){
    evento.target.classList.remove("selected");

    const labels = document.getElementsByTagName('label');

    resaltarLabels(labels, evento);
}

function resaltarDesresaltar(evento){
    evento.target.classList.toggle("selected");

    const labels = document.getElementsByTagName('label');

    resaltarLabels(labels, evento);
}

function resaltarLabels(labels, evento){
    for(let label of labels){
        if(label.htmlFor == evento.target.id){
            label.classList.toggle("label-selected");
        }
    }
}

function obtenerGenero(){
    /*
    const gSelected = document.querySelectorAll("input[name=interest]:checked");

    for(let g of gSelected){
        gactivos.push(g.value);
    }
    */
    const genero = document.getElementsByName("interest");
    const gactivos = [];
    for(let g of genero){
        if (g.checked){
            gactivos.push(g.value);
        }
    }
    if(gactivos.length === 0){
        gactivos.push("male");
        gactivos.push("female");
    }

    const index = gactivos.length > 1 ? Math.floor(Math.random() * 2) : 0;
    return gactivos[index];
}

function enviar(evento){
    evento.preventDefault();
    const nacionalidad = document.getElementById("nationality");
    const genero = obtenerGenero();

    window.location.href= `its-a-match.html?nac=${nacionalidad.value}&genero=${genero}`;
}

function enviar2(evento){
    evento.preventDefault();

    const nac = document.getElementById("nationality").value;
    const genero = obtenerGenero();

    const request = new Request(
        `https://randomuser.me/api/?nat=${nac}&gender=${genero}`,
        {
            method: 'GET',
            headers: new Headers({"Content-Type": "application/json"})
        }
    );

    fetch(request).then(function (response) {
        return response.json();
    }).then(function (data){
        localStorage.setItem("matchinfo", JSON.stringify(data.results[0]));
        window.location.href="its-a-match.html";
    }).catch(function (error) {
        alert("Hubo un error encontrando a tu otra mitad :(");
    })
}