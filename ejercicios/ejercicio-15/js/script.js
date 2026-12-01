const form = document.getElementById("form_tareas");
const nombre_tarea = document.getElementById("nombre_tarea");
const prioridad = document.getElementById("prioridad");
const lista_tareas = document.getElementById("lista_tareas");
const contador_pendientes = document.getElementById("contador_pendientes");
const filtro = document.getElementById("filtro");
const mensaje = document.getElementById("mensaje");

let pendientes = 0;

function filtrarTareas() {
    const tareas = lista_tareas.querySelectorAll("li");

    tareas.forEach(function(tarea){
        const completada = tarea.classList.contains("completada");
        tarea.hidden = false;

        if (filtro.value == "pendientes" && completada) {
            tarea.hidden = true;
        }

        if (filtro.value == "completadas" && !completada) {
            tarea.hidden = true;
        }
    });
}

filtro.addEventListener("change", filtrarTareas);

form.addEventListener("submit", function(event){
    event.preventDefault();
    mensaje.textContent = "";

    if (nombre_tarea.value.trim() == "") {
        mensaje.textContent = "Debes ingresar una tarea";
        return;
    }

    const tarea = document.createElement("li");
    tarea.className = "list-group-item";
    tarea.title = "Puedes completar o eliminar esta tarea";

    const nombre = document.createElement("span");
    nombre.className = "nombre_tarea d-block mb-2";
    nombre.textContent = `${nombre_tarea.value.trim()} - Prioridad: ${prioridad.value}`;

    const completar = document.createElement("button");
    completar.type = "button";
    completar.className = "btn btn-success btn-sm me-2";
    completar.textContent = "Completar";

    const eliminar = document.createElement("button");
    eliminar.type = "button";
    eliminar.className = "btn btn-danger btn-sm";
    eliminar.textContent = "Eliminar";

    completar.addEventListener("click", function(){
        tarea.classList.add("completada");
        completar.disabled = true;
        completar.textContent = "Completada";
        pendientes--;
        contador_pendientes.textContent = pendientes;
        filtrarTareas();
    });

    eliminar.addEventListener("click", function(){
        if (!tarea.classList.contains("completada")) {
            pendientes--;
        }

        tarea.remove();
        contador_pendientes.textContent = pendientes;
    });

    tarea.appendChild(nombre);
    tarea.appendChild(completar);
    tarea.appendChild(eliminar);
    lista_tareas.appendChild(tarea);

    pendientes++;
    contador_pendientes.textContent = pendientes;
    filtrarTareas();
    nombre_tarea.value = "";
    nombre_tarea.focus();
})

