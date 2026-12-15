const formulario = document.querySelector("#formulario-nota");
const entrada = document.querySelector("#texto-nota");
const lista = document.querySelector("#lista-notas");
const mensaje = document.querySelector("#mensaje");
const filtro = document.querySelector("#filtro");
const estadoVacio = document.querySelector("#estado-vacio");
const botonDeshacer = document.querySelector("#deshacer");

let notas = [];

try {
    const guardadas = localStorage.getItem("app-notas");
    notas = guardadas ? JSON.parse(guardadas) : [];

    if (!Array.isArray(notas)) {
        notas = [];
    }
} catch {
    notas = [];
}

let notaEliminada = null;
let indiceEliminado = -1;

function mostrarMensaje(texto, tipo = "info") {
    mensaje.textContent = texto;
    mensaje.className = `mensaje ${tipo}`;
}

function guardarNotas() {
    localStorage.setItem("app-notas", JSON.stringify(notas));
}

function crearBoton(texto, clase, accion, descripcion) {
    const boton = document.createElement("button");

    boton.type = "button";
    boton.className = clase;
    boton.textContent = texto;
    boton.setAttribute("aria-label", descripcion);
    boton.addEventListener("click", accion);

    return boton;
}

function mostrarNotas() {
    lista.innerHTML = "";

    const visibles = notas.filter(nota => {
        if (filtro.value === "pendientes") {
            return !nota.completada;
        }

        if (filtro.value === "completadas") {
            return nota.completada;
        }

        return true;
    });

    estadoVacio.hidden = visibles.length > 0;

    if (visibles.length === 0) {
        estadoVacio.textContent = notas.length === 0
            ? "Todavía no tienes notas. Agrega la primera."
            : "No hay notas en este filtro.";
    }

    visibles.forEach(nota => {
        const elemento = document.createElement("li");
        elemento.className = nota.completada
            ? "nota completada"
            : "nota";

        const texto = document.createElement("p");
        texto.className = "nota-texto";
        texto.textContent = nota.texto;

        const acciones = document.createElement("div");
        acciones.className = "acciones-nota";

        const botonCompletar = crearBoton(
            nota.completada ? "Marcar pendiente" : "Completar",
            "boton boton-secundario",
            () => {
                nota.completada = !nota.completada;
                guardarNotas();
                mostrarNotas();

                mostrarMensaje(
                    nota.completada
                        ? "Nota marcada como completada."
                        : "Nota marcada como pendiente.",
                    "exito"
                );
            },
            nota.completada
                ? "Marcar nota como pendiente"
                : "Marcar nota como completada"
        );

        const botonEliminar = crearBoton(
            "Eliminar",
            "boton boton-secundario",
            () => eliminarNota(nota.id),
            "Eliminar nota"
        );

        acciones.append(botonCompletar, botonEliminar);
        elemento.append(texto, acciones);
        lista.appendChild(elemento);
    });
}

formulario.addEventListener("submit", evento => {
    evento.preventDefault();

    const texto = entrada.value.trim();

    if (!texto) {
        mostrarMensaje(
            "Escribe una nota antes de agregarla.",
            "error"
        );

        entrada.focus();
        return;
    }

    const nuevaNota = {
        id: `${Date.now()}-${Math.random()}`,
        texto,
        completada: false
    };

    notas.unshift(nuevaNota);
    guardarNotas();

    formulario.reset();
    filtro.value = "todas";
    mostrarNotas();

    mostrarMensaje("Nota agregada correctamente.", "exito");
    entrada.focus();
});

function eliminarNota(id) {
    const indice = notas.findIndex(nota => nota.id === id);

    if (indice === -1) {
        return;
    }

    const confirmar = window.confirm(
        "¿Seguro que deseas eliminar esta nota?"
    );

    if (!confirmar) {
        mostrarMensaje(
            "Eliminación cancelada. La nota se conservó.",
            "info"
        );
        return;
    }

    indiceEliminado = indice;
    notaEliminada = notas[indice];

    notas.splice(indice, 1);
    guardarNotas();
    mostrarNotas();

    botonDeshacer.hidden = false;

    mostrarMensaje(
        "Nota eliminada. Puedes deshacer esta acción.",
        "info"
    );
}

botonDeshacer.addEventListener("click", () => {
    if (!notaEliminada) {
        return;
    }

    notas.splice(indiceEliminado, 0, notaEliminada);

    const textoRestaurado = notaEliminada.texto;

    notaEliminada = null;
    indiceEliminado = -1;
    botonDeshacer.hidden = true;
    filtro.value = "todas";

    guardarNotas();
    mostrarNotas();

    mostrarMensaje(
        `Nota restaurada: ${textoRestaurado}`,
        "exito"
    );
});

filtro.addEventListener("change", () => {
    mostrarNotas();

    mostrarMensaje(
        `Filtro aplicado: ${
            filtro.options[filtro.selectedIndex].text
        }.`,
        "info"
    );
});

mostrarNotas();