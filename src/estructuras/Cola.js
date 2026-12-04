const Nodo = require("./Nodo");

class Cola {
  constructor() {
    this.frente = null;
    this.final = null;
    this.cantidad = 0;
  }

  // O(1): agrega un dato al final de la cola
  encolar(dato) {
    const nuevo = new Nodo(dato);

    if (this.estaVacia()) {
      // Caso especial: cola vacía, frente y final son el mismo nodo
      this.frente = nuevo;
      this.final = nuevo;
    } else {
      this.final.siguiente = nuevo;
      this.final = nuevo;
    }

    this.cantidad++;
  }

  // O(1): saca y devuelve el dato del frente, o null si la cola está vacía
  desencolar() {
    if (this.estaVacia()) {
      return null;
    }

    const dato = this.frente.dato;
    this.frente = this.frente.siguiente;

    // Si era el único nodo, la cola queda vacía: final también debe ser null
    if (this.frente === null) {
      this.final = null;
    }

    this.cantidad--;
    return dato;
  }

  // O(1): devuelve el dato del frente sin sacarlo, o null si está vacía
  verFrente() {
    if (this.estaVacia()) {
      return null;
    }
    return this.frente.dato;
  }

  // O(1)
  estaVacia() {
    return this.frente === null;
  }

  // O(1)
  tamanio() {
    return this.cantidad;
  }
}

module.exports = Cola;