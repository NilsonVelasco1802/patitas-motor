const Nodo = require("./Nodo");

class Pila {
  constructor() {
    this.tope = null;   // el nodo de arriba (el último que entró)
    this.cantidad = 0;  // se llama cantidad porque tamanio() es un método
  }

  // O(1): el nuevo nodo apunta al tope actual y luego pasa a ser el tope
  apilar(dato) {
    const nuevo = new Nodo(dato);
    nuevo.siguiente = this.tope;
    this.tope = nuevo;
    this.cantidad++;
  }

  // O(1): devuelve el dato del tope y el tope baja al siguiente nodo
  desapilar() {
    if (this.estaVacia()) {
      return null;
    }
    const dato = this.tope.dato;
    this.tope = this.tope.siguiente;
    this.cantidad--;
    return dato;
  }

  // O(1): mira el tope sin sacarlo
  verTope() {
    if (this.estaVacia()) {
      return null;
    }
    return this.tope.dato;
  }

  // O(1)
  estaVacia() {
    return this.tope === null;
  }

  // O(1)
  tamanio() {
    return this.cantidad;
  }
}

module.exports = Pila;