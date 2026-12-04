const RegistroClinico = require("./RegistroClinico");
const Pila = require("../estructuras/Pila")

class Editor {
  constructor() {
    this.registro = new RegistroClinico();
    this.pilaDeshacer = new Pila(); // acciones hechas (la última queda arriba)
    this.pilaRehacer = new Pila(); // acciones deshechas
  }

  // Registra una atención y la guarda como acción para poder deshacerla
  agregar(mascota, atencion) {
    this.registro.registrarAtencion(mascota, atencion);
    this.pilaDeshacer.apilar({
      tipo: "agregar",
      mascota,
      atencion,
      anterior: null,
    });
    this.pilaRehacer = new Pila(); // acción nueva: ya no se puede rehacer lo anterior
  }

  // Elimina la primera atención que cumple la condición.
  // Devuelve la atención eliminada o null si no había nada que eliminar.
  eliminar(mascota, condicion) {
    const historial = this.registro.obtenerHistorial(mascota);
    if (historial === null) {
      return null;
    }

    // Antes de eliminar, anotamos qué atención estaba justo antes,
    // para poder devolverla a su lugar al deshacer.
    const datos = historial.aArreglo();
    let posicion = -1;
    for (let i = 0; i < datos.length; i++) {
      if (condicion(datos[i])) {
        posicion = i;
        break;
      }
    }
    if (posicion === -1) {
      return null;
    }
    const anterior = posicion > 0 ? datos[posicion - 1] : null;

    const eliminada = historial.eliminar(condicion);
    this.pilaDeshacer.apilar({
      tipo: "eliminar",
      mascota,
      atencion: eliminada,
      anterior,
    });
    this.pilaRehacer = new Pila(); // acción nueva: se pierde lo que se podía rehacer
    return eliminada;
  }

  // Revierte la última acción. Devuelve true si deshizo algo, false si no había nada.
  deshacer() {
    const accion = this.pilaDeshacer.desapilar();
    if (accion === null) {
      return false;
    }

    if (accion.tipo === "agregar") {
      this.quitarAtencion(accion.mascota, accion.atencion);
    } else {
      this.reponerAtencion(accion);
    }

    this.pilaRehacer.apilar(accion);
    return true;
  }

  // Vuelve a hacer la última acción deshecha. Devuelve true o false igual que deshacer.
  rehacer() {
    const accion = this.pilaRehacer.desapilar();
    if (accion === null) {
      return false;
    }

    if (accion.tipo === "agregar") {
      this.registro.registrarAtencion(accion.mascota, accion.atencion);
    } else {
      this.quitarAtencion(accion.mascota, accion.atencion);
    }

    this.pilaDeshacer.apilar(accion);
    return true;
  }

  // Quita de la lista una atención concreta (la misma, no una parecida)
  quitarAtencion(mascota, atencion) {
    const historial = this.registro.obtenerHistorial(mascota);
    historial.eliminar((a) => a === atencion);
  }

  // Devuelve una atención eliminada a su posición original
  reponerAtencion(accion) {
    const historial = this.registro.obtenerHistorial(accion.mascota);
    if (accion.anterior === null) {
      historial.agregarAlInicio(accion.atencion);
    } else {
      historial.insertarDespuesDe(
        (a) => a === accion.anterior,
        accion.atencion,
      );
    }
  }
  agregar(mascota, atencion) {
    this.registro.registrarAtencion(mascota, atencion);
    this.pilaDeshacer.apilar({
      tipo: "agregar",
      mascota,
      atencion,
      anterior: null,
    });
    this.pilaRehacer = new Pila(); // regla: acción nueva, se vacía rehacer
  }
}

module.exports = Editor;
