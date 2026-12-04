const ListaEnlazada = require("../estructuras/ListaEnlazada")

class RegistroClinico {
  constructor() {
    this.historiales = new Map(); // nombre de la mascota -> ListaEnlazada
  }

  // Si la mascota no tiene historial todavía, le crea uno nuevo
  agregarAtencion(mascota, atencion) {
    if (!this.historiales.has(mascota)) {
      this.historiales.set(mascota, new ListaEnlazada());
    }
    this.historiales.get(mascota).agregarAlFinal(atencion);
  }

  // Devuelve la lista de esa mascota, o null si no existe
  obtenerHistorial(mascota) {
    return this.historiales.get(mascota) || null;
  }

    // Crea el historial si no existe y agrega la atención al final
  registrarAtencion(mascota, atencion) {
    if (!this.historiales.has(mascota)) {
      this.historiales.set(mascota, new ListaEnlazada());
    }
    this.historiales.get(mascota).agregarAlFinal(atencion);
  }

  // Devuelve la lista de esa mascota, o null si no existe
  obtenerHistorial(mascota) {
    return this.historiales.get(mascota) || null;
  }
}

module.exports = RegistroClinico;