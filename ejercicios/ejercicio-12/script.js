const numero = document.getElementById("numero");
const form = document.querySelector("form");
const contenedor_tabla = document.getElementById("tabla-resultado");
const titulo = document.getElementById("titulo");

form.addEventListener("submit", function(event){
    event.preventDefault();
    const numero_listo = parseInt(numero.value);
    const titulo = document.getElementById("titulo");
    titulo.textContent = `Tabla del ${numero_listo}`

    const numero_tabla = parseInt(numero.value);
    for (let i = 1; i < 13; i++) {
        if (i == 1) {
            contenedor_tabla.innerHTML = (`<ul id="tablas"></ul>`);   
        }
        const tablas = document.getElementById("tablas");
        tablas.innerHTML += (`<li>${numero_listo} x ${i} = ${numero_listo*i}</li>`);
        
    }
})
