const form = document.getElementById("form_gastos");
const presupuesto_inicial = document.getElementById("presupuesto_inicial");
const nombre_gasto = document.getElementById("nombre_gasto");
const valor_gasto = document.getElementById("valor_gasto");
const presupuesto_resumen = document.getElementById("presupuesto_resumen");
const lista_gastos = document.getElementById("lista_gastos");
const total_gastado = document.getElementById("total_gastado");
const saldo_disponible = document.getElementById("saldo_disponible");
const mensaje = document.getElementById("mensaje");
const aviso_presupuesto = document.getElementById("aviso_presupuesto");

let total = 0;

function actualizarResumen() {
    const presupuesto = Number(presupuesto_inicial.value);
    const saldo = presupuesto - total;

    presupuesto_resumen.textContent = presupuesto.toFixed(2);
    total_gastado.textContent = total.toFixed(2);
    saldo_disponible.textContent = saldo.toFixed(2);

    if (saldo < 0) {
        saldo_disponible.style.color = "red";
        aviso_presupuesto.textContent = "Has superado tu presupuesto";
    } else {
        saldo_disponible.style.color = "green";
        aviso_presupuesto.textContent = "";
    }
}

presupuesto_inicial.addEventListener("input", actualizarResumen);

form.addEventListener("submit", function(event){
    event.preventDefault();
    mensaje.textContent = "";

    if (nombre_gasto.value.trim() == "") {
        mensaje.textContent = "Debes ingresar el nombre del gasto";
        return;
    }

    const valor = Number(valor_gasto.value);
    total += valor;

    const gasto = document.createElement("li");
    gasto.className = "list-group-item";
    gasto.textContent = `${nombre_gasto.value.trim()}: $${valor.toFixed(2)}`;
    lista_gastos.appendChild(gasto);

    actualizarResumen();
    nombre_gasto.value = "";
    valor_gasto.value = "";
    nombre_gasto.focus();
})
