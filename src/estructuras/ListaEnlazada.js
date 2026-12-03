const Nodo = require("./Nodo");

class ListaEnlazada {
  constructor() {
    this.cabeza = null;
    this.cola = null;
    this.tamanio = 0;
  }

  agregarAlFinal(dato) {
    const nuevo = new Nodo(dato);
    if (!this.cabeza) this.cabeza = nuevo;
    else this.cola.siguiente = nuevo;
    this.cola = nuevo;
    this.tamanio++;
  }

  agregarAlInicio(dato) {
    const nuevo = new Nodo(dato);
    nuevo.siguiente = this.cabeza;
    this.cabeza = nuevo;
    if (!this.cola) this.cola = nuevo;
    this.tamanio++;
  }

  recorrer(callback) {
    let actual = this.cabeza;
    while (actual) {
      callback(actual.dato);
      actual = actual.siguiente;
    }
  }

  aArreglo() {
    const resultado = [];
    this.recorrer((dato) => resultado.push(dato));
    return resultado;
  }

  estaVacia() {
    return this.cabeza === null;
  }

  obtenerTamanio() {
    return this.tamanio;
  }

  buscar(condicion) {
    let actual = this.cabeza;

    while (actual) {
      if (condicion(actual.dato)) {
        return actual.dato;
      }
      actual = actual.siguiente;
    }

    return null;
  }

  insertarDespuesDe(condicion, dato) {
    let actual = this.cabeza;

    while (actual) {
      if (condicion(actual.dato)) {
        const nuevo = new Nodo(dato);

        nuevo.siguiente = actual.siguiente;
        actual.siguiente = nuevo;

        if (actual === this.cola) {
          this.cola = nuevo;
        }

        this.tamanio++;
        return true;
      }
      actual = actual.siguiente;
    }

    return false;
  }

  eliminar(condicion) {
    let anterior = null;
    let actual = this.cabeza;

    while (actual) {
      if (condicion(actual.dato)) {
        // 1. Desconectar el nodo
        if (anterior === null) {
          this.cabeza = actual.siguiente;
        } else {
          anterior.siguiente = actual.siguiente;
        }

        // 2. Actualizar la cola si eliminamos el último
        if (actual === this.cola) {
          this.cola = anterior;
        }

        this.tamanio--;
        return actual.dato;
      }

      anterior = actual;
      actual = actual.siguiente;
    }

    return null;
  }

  // ---- Tamaño ----
  tamanioRecursivo() {
    return this.tamanioDesde(this.cabeza);
  }

  tamanioDesde(nodo) {
    if (nodo === null) {
      return 0;
    }
    return 1 + this.tamanioDesde(nodo.siguiente);
  }

  // ---- Costo total ----
  costoTotalRecursivo() {
    return this.costoTotalDesde(this.cabeza);
  }

  costoTotalDesde(nodo) {
    if (nodo === null) {
      return 0;
    }
    return nodo.dato.costo + this.costoTotalDesde(nodo.siguiente);
  }

  // ---- Buscar ----
  buscarRecursivo(condicion) {
    return this.buscarDesde(this.cabeza, condicion);
  }

  buscarDesde(nodo, condicion) {
    if (nodo === null) {
      return null;
    }
    if (condicion(nodo.dato)) {
      return nodo.dato;
    }
    return this.buscarDesde(nodo.siguiente, condicion);
  }

  // ---- Imprimir al revés ----
  imprimirAlReves() {
    this.imprimirAlRevesDesde(this.cabeza);
  }

  imprimirAlRevesDesde(nodo) {
    if (nodo === null) {
      return;
    }
    this.imprimirAlRevesDesde(nodo.siguiente); // primero el resto de la lista...
    console.log(`${nodo.dato.fecha} - ${nodo.dato.motivo}`); // ...y después este nodo
  }
}

module.exports = ListaEnlazada;
