// gestorTareas.js
import fs from "fs";
import readlineSync from "readline-sync";
import { Tarea } from "./tarea.js";

function GestorTareas() {
  this.tareas = [];
  this.cargarArchivo();
}

// =========================
// 📌 1. LECTURA DEL ARCHIVO
// =========================
GestorTareas.prototype.cargarArchivo = function () {
  try {
    const data = fs.readFileSync("tasks.json", "utf8");
    const json = JSON.parse(data);

    json.forEach((obj, i) => {
      if (!obj.titulo || !obj.estado || !obj.creacion) {
        console.log(`❌ Error en tarea ${i}: faltan campos obligatorios.`);
        return;
      }
      this.tareas.push(new Tarea(obj));
    });

    console.log(`\n📂 Se cargaron ${this.tareas.length} tareas desde tasks.json`);

  } catch (err) {
    console.log("❌ No se pudo leer el archivo tasks.json");
  }
};

// =========================
// 📌 2. AGREGAR NUEVA TAREA
// =========================
GestorTareas.prototype.agregarTarea = function () {
  console.log("\n➕ Agregar nueva tarea");

  const titulo = readlineSync.question("Título: ");

  const dificultad = readlineSync.questionInt("Dificultad (1-3): ");

  const nueva = new Tarea({
    titulo,
    description: null,
    estado: "PENDING",
    creacion: new Date().toISOString().split("T")[0],
    ultimaEdicion: null,
    vencimiento: null,
    dificultad
  });

  this.tareas.push(nueva);

  console.log("✅ Tarea agregada.");
  this.guardarArchivo();
};

// =========================
// 📌 3. LISTAR
// =========================
GestorTareas.prototype.listarTareas = function () {
  if (this.tareas.length === 0) return console.log("No hay tareas.");

  console.log("\n📋 LISTA DE TAREAS:");
  this.tareas.forEach((t, i) => {
    console.log(`\nID: ${i + 1}`);
    console.log(t.mostrar());
  });
};

// =========================
// 📌 4. EDITAR TAREA
// =========================
GestorTareas.prototype.editarTarea = function () {
  const id = readlineSync.questionInt("Ingrese ID a editar: ") - 1;

  if (!this.tareas[id]) return console.log("❌ ID inválido.");

  const campo = readlineSync.question("Campo a editar (titulo, description, estado, dificultad, vencimiento): ");
  const valor = readlineSync.question("Nuevo valor: ");

  this.tareas[id].editar(campo, valor);
  console.log("✏️ Tarea editada.");
  this.guardarArchivo();
};

// =========================
// 📌 5. GUARDAR ARCHIVO
// =========================
GestorTareas.prototype.guardarArchivo = function () {
  const json = JSON.stringify(this.tareas, null, 2);

  fs.writeFileSync("tasks.json", json);
  console.log("💾 Cambios guardados en tasks.json");
};

export { GestorTareas };
