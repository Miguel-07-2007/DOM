const coincidencia = window.location.pathname.match(/ejercicio-(\d+)/);

if (coincidencia) {
    const ejercicioActual = Number(coincidencia[1]);
    const ejercicioAnterior = ejercicioActual === 1 ? 15 : ejercicioActual - 1;
    const ejercicioSiguiente = ejercicioActual === 15 ? 1 : ejercicioActual + 1;

    const estilos = document.createElement("style");
    estilos.textContent = `
        .navegacion-ejercicios {
            position: fixed;
            z-index: 1030;
            left: 0;
            right: 0;
            bottom: 0.75rem;
            display: flex;
            justify-content: space-between;
            padding: 0 0.75rem;
            pointer-events: none;
        }
        .boton-ejercicio {
            padding: 0.25rem 0.5rem;
            border-radius: 0.375rem;
            background-color: #212529;
            color: #fff;
            font-size: 0.75rem;
            line-height: 1.5;
            text-decoration: none;
            pointer-events: auto;
        }
        .boton-ejercicio:hover,
        .boton-ejercicio:focus {
            background-color: #495057;
            color: #fff;
        }
    `;
    document.head.appendChild(estilos);

    const navegacion = document.createElement("nav");
    navegacion.className = "navegacion-ejercicios";
    navegacion.setAttribute("aria-label", "Navegacion entre ejercicios");

    const anterior = document.createElement("a");
    anterior.className = "boton-ejercicio";
    anterior.href = `../ejercicio-${ejercicioAnterior}/index.html`;
    anterior.textContent = `Ejercicio ${ejercicioAnterior}`;
    anterior.setAttribute("aria-label", `Ir al ejercicio ${ejercicioAnterior}`);

    const siguiente = document.createElement("a");
    siguiente.className = "boton-ejercicio";
    siguiente.href = `../ejercicio-${ejercicioSiguiente}/index.html`;
    siguiente.textContent = `Ejercicio ${ejercicioSiguiente}`;
    siguiente.setAttribute("aria-label", `Ir al ejercicio ${ejercicioSiguiente}`);

    navegacion.appendChild(anterior);
    navegacion.appendChild(siguiente);
    document.body.appendChild(navegacion);
}
