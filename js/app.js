// La lista de tareas de desarrollo PHP: un arreglo de objetos.
const tareas = [
  { titulo: "Configurar conexión PDO con MySQL", prioridad: "alta", estado: "pendiente" },
  { titulo: "Validar login con sesiones ($_SESSION)", prioridad: "baja", estado: "completada" },
];

// ¿Es válido el título? (entre 3 y 80 caracteres, limpiando espacios extremos)
function esTituloValido(titulo) {
  const limpio = titulo.trim();
  return limpio.length >= 3 && limpio.length <= 80;
}

// Crear una tarea solo si el título es válido. Devuelve true o false.
function crearTarea(titulo, prioridad) {
  if (!esTituloValido(titulo)) {
    console.log("Título no válido: debe tener entre 3 y 80 caracteres.");
    return false;
  }
  tareas.push({
    titulo: titulo.trim(),
    prioridad: prioridad,
    estado: "pendiente",
  });
  return true;
}

// Contar las tareas pendientes.
function contarPendientes() {
  return tareas.filter((t) => t.estado === "pendiente").length;
}

// Listar todas las tareas en la consola.
function listar() {
  for (const t of tareas) {
    console.log(`${t.titulo} (${t.prioridad}) - ${t.estado}`);
  }
}