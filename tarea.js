// tarea.js

function Tarea(data) {
  this.titulo = data.titulo;
  this.description = data.description ?? null;
  this.estado = data.estado;
  this.creacion = data.creacion;
  this.ultimaEdicion = data.ultimaEdicion ?? null;
  this.vencimiento = data.vencimiento ?? null;
  this.dificultad = data.dificultad;
}

// Editar datos de la tarea
Tarea.prototype.editar = function (campo, valor) {
  if (campo in this) {
    this[campo] = valor;
    this.ultimaEdicion = new Date().toISOString().split("T")[0];
  }
};

// Mostrar tarea formateada
Tarea.prototype.mostrar = function () {
  return `
📌 ${this.titulo}
   Estado: ${this.estado}
   Dificultad: ${this.dificultad}
   Creación: ${this.creacion}
   Última edición: ${this.ultimaEdicion ?? "—"}
   Vencimiento: ${this.vencimiento ?? "—"}
`;
};

export { Tarea };
