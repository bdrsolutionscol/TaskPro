
// ZONA DEL TITULO DE LA PAGINA
const titulo = document.querySelector("h1");
titulo.textContent = "Hola Usuario";

// SUBTITULO
const subtitulo = document.querySelector(".subtitle");
subtitulo.textContent = "Sigamos avanzando en tus metas";


// ZONA DE TAREAS
const formulario = document.querySelector(".task-form");
const input = document.querySelector("#task-input");
const lista = document.querySelector(".tasks ul");

// RECUPERAR TAREAS GUARDADAS
let tareas = JSON.parse(localStorage.getItem("tareas")) || [];


// FUNCION PARA GUARDAR TAREAS
function guardarTareas() {
    localStorage.setItem("tareas", JSON.stringify(tareas));
}


// FUNCION PARA MOSTRAR TAREAS
function mostrarTareas() {

    lista.innerHTML = "";

    tareas.forEach(function (tarea) {

        const nuevaTarea = document.createElement("li");

        const etiqueta = document.createElement("label");
        etiqueta.className = "task-label";

        const casilla = document.createElement("input");
        casilla.type = "checkbox";
        casilla.checked = tarea.hecho;

        const texto = document.createElement("span");
        texto.className = "task-text";
        texto.textContent = tarea.titulo;

        texto.classList.toggle("task-done", tarea.hecho);

        casilla.addEventListener("change", function () {

            tarea.hecho = casilla.checked;

            texto.classList.toggle("task-done", tarea.hecho);

            guardarTareas();

        });

        const badge = document.createElement("span");
        badge.className = "badge";
        badge.textContent = "Hoy";

        etiqueta.appendChild(casilla);
        etiqueta.appendChild(texto);

        nuevaTarea.appendChild(etiqueta);
        nuevaTarea.appendChild(badge);

        lista.appendChild(nuevaTarea);

        

    });

}


// AGREGAR NUEVAS TAREAS
formulario.addEventListener("submit", function (evento) {

    evento.preventDefault();

    const nombreTarea = input.value.trim();

    if (nombreTarea === "") {
        alert("Ingresa caracteres válidos");
        return;
    }

    const tarea = {
        titulo: nombreTarea,
        hecho: false,
    };

    tareas.push(tarea);

    guardarTareas();

    mostrarTareas();

    input.value = "";

    console.log(tareas);

    alert("Se ha agregado una nueva tarea");

});

mostrarTareas();
