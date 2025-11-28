// app.js
import readlineSync from "readline-sync";
import { GestorTareas } from "./gestorTareas.js";

const gestor = new GestorTareas();

let opcion;
do {
  console.log("\n===== 📘 GESTOR DE TAREAS =====");
  console.log("1. Agregar tarea");
  console.log("2. Listar tareas");
  console.log("3. Editar tarea");
  console.log("0. Salir");

  opcion = readlineSync.questionInt("Seleccione una opción: ");

  switch (opcion) {
    case 1:
      gestor.agregarTarea();
      break;
    case 2:
      gestor.listarTareas();
      break;
    case 3:
      gestor.editarTarea();
      break;
    case 0:
      console.log("👋 Saliendo...");
      break;
    default:
      console.log("❌ Opción inválida.");
  }
} while (opcion !== 0);
