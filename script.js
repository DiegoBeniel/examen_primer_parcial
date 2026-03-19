let tareas = [];

function mostrarTareas() {
    let html = "";
    for (let i = 0; i < tareas.length; i++) {
        let t = tareas[i];
        let clase = t.completada ? "completada" : "";
        let textoBoton = t.completada ? "Deshacer" : "Completar";

        html += "<li>";
        html += "<span class='" + clase + "'>" + t.texto + "</span>";
        html += "<button class='boton_completado' onclick='marcarCompletada(" + i + ")'>" + textoBoton + "</button>";
        html += "<button class='boton_borrar' onclick='eliminarTarea(" + i + ")'>Borrar</button>";
        html += "</li>";
    }
    document.getElementById("listaContenedor").innerHTML = html;
}

function agregarTarea() {
    let caja = document.getElementById("entradaTarea");
    let texto = caja.value;
    if (texto === "") return;

    tareas.push({ texto: texto, completada: false });
    caja.value = "";
    guardarEnMemoria();
    mostrarTareas();
}

function marcarCompletada(indice) {
    tareas[indice].completada = !tareas[indice].completada;
    guardarEnMemoria();
    mostrarTareas();
}

function eliminarTarea(indice) {
    tareas.splice(indice, 1);
    guardarEnMemoria();
    mostrarTareas();
}

function borrarTodo() {
    tareas = [];
    guardarEnMemoria();
    mostrarTareas();
}

function guardarEnMemoria() {
    localStorage.setItem("misTareasGuardadas", JSON.stringify(tareas));
}

function cargarDeMemoria() {
    let datos = localStorage.getItem("misTareasGuardadas");
    if (datos !== null) {
        tareas = JSON.parse(datos);
    }
}

cargarDeMemoria();
mostrarTareas();