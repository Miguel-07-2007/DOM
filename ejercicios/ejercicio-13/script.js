const miniatura_ducati = document.getElementById("miniatura_ducati");
const miniatura_triumph = document.getElementById("miniatura_triumph");
const miniatura_yamaha = document.getElementById("miniatura_yamaha");
const miniaturas = document.querySelectorAll(".miniatura");

const imagen_seleccionada = document.getElementById("imagen_seleccionada");

miniatura_ducati.addEventListener("click", function(){
    imagen_seleccionada.src = "img/ducati-supersport-unsplash.jpg";
    
    miniaturas.forEach(miniatura => {
        miniatura.style.outline = "none";
    });
    miniatura_ducati.style.outline = "3px solid red";
    miniatura_ducati.style.outlineOffset = "4px";
})

miniatura_triumph.addEventListener("click", function(){
    imagen_seleccionada.src = "img/triumph-daytona-unsplash.jpg";
    
        miniaturas.forEach(miniatura => {
        miniatura.style.outline = "none";
    });
    miniatura_triumph.style.outline = "3px solid red";
    miniatura_triumph.style.outlineOffset = "4px";
})

miniatura_yamaha.addEventListener("click", function(){
    imagen_seleccionada.src = "img/yamaha-r6-unsplash.jpg";
        miniaturas.forEach(miniatura => {
        miniatura.style.outline = "none";
    });
    miniatura_yamaha.style.outline = "3px solid red"
    miniatura_yamaha.style.outlineOffset = "4px";
})