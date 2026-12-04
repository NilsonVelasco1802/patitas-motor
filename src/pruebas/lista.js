const ListaEnlazada = require("../estructuras/ListaEnlazada")

function verificar(descripcion, condicion) {
  console.log((condicion ? "✅ " : "❌ ") + descripcion);
}

// Revisa cabeza, cola, tamanio y el orden completo de la lista
function revisar(lista, datoCabeza, datoCola, tamanio, orden) {
  const dCabeza = lista.cabeza ? lista.cabeza.dato : null;
  const dCola = lista.cola ? lista.cola.dato : null;

  verificar("cabeza es " + datoCabeza, dCabeza === datoCabeza);
  verificar("cola es " + datoCola, dCola === datoCola);
  verificar("tamanio es " + tamanio, lista.tamanio === tamanio);
  verificar("orden es [" + orden + "]", lista.aArreglo().join(",") === orden.join(","));

  // La cola nunca debe apuntar a otro nodo
  if (lista.cola) {
    verificar("cola.siguiente es null", lista.cola.siguiente === null);
  }
}

// ---------- AGREGAR AL FINAL ----------

console.log("\nCaso 1: al final, lista vacía");
const l1 = new ListaEnlazada();
l1.agregarAlFinal("A");
revisar(l1, "A", "A", 1, ["A"]);

console.log("\nCaso 2: al final, lista con un nodo");
const l2 = new ListaEnlazada();
l2.agregarAlFinal("A");
l2.agregarAlFinal("B");
revisar(l2, "A", "B", 2, ["A", "B"]);

console.log("\nCaso 3: al final, lista con varios nodos");
const l3 = new ListaEnlazada();
l3.agregarAlFinal("A");
l3.agregarAlFinal("B");
l3.agregarAlFinal("C");
l3.agregarAlFinal("D");
revisar(l3, "A", "D", 4, ["A", "B", "C", "D"]);

// ---------- AGREGAR AL INICIO ----------

console.log("\nCaso 4: al inicio, lista vacía");
const l4 = new ListaEnlazada();
l4.agregarAlInicio("A");
revisar(l4, "A", "A", 1, ["A"]);

console.log("\nCaso 5: al inicio, lista con un nodo");
const l5 = new ListaEnlazada();
l5.agregarAlInicio("B");
l5.agregarAlInicio("A");
revisar(l5, "A", "B", 2, ["A", "B"]);

console.log("\nCaso 6: al inicio, lista con varios nodos");
const l6 = new ListaEnlazada();
l6.agregarAlInicio("D");
l6.agregarAlInicio("C");
l6.agregarAlInicio("B");
l6.agregarAlInicio("A");
revisar(l6, "A", "D", 4, ["A", "B", "C", "D"]);


const lista = new ListaEnlazada();
lista.agregarAlFinal({ fecha: "2024-01-10", motivo: "Vacuna", veterinario: "Dra. Ruiz", costo: 50000 });
lista.agregarAlFinal({ fecha: "2024-03-05", motivo: "Control", veterinario: "Dr. Pérez", costo: 30000 });

console.log(lista.buscar((a) => a.motivo === "Vacuna"));   // devuelve la primera atención
console.log(lista.buscar((a) => a.motivo === "Cirugía"));  // null

const vacia = new ListaEnlazada();
console.log(vacia.buscar((a) => a.motivo === "Vacuna"));   // null, sin error




// Crea una lista con los motivos dados, en ese orden
function crearLista(motivos) {
  const lista = new ListaEnlazada();
  for (const motivo of motivos) {
    lista.agregarAlFinal({ motivo: motivo });
  }
  return lista;
}

// Devuelve los motivos de la lista como texto, por ejemplo "A,B,C"
function orden(lista) {
  return lista.aArreglo().map((a) => a.motivo).join(",");
}

// ---------- Caso 1: eliminar en lista vacía ----------
console.log("\nCaso 1: eliminar en lista vacía");
{
  const lista = new ListaEnlazada();
  const eliminado = lista.eliminar((a) => a.motivo === "A");

  verificar("devuelve null", eliminado === null);
  verificar("cabeza sigue en null", lista.cabeza === null);
  verificar("cola sigue en null", lista.cola === null);
  verificar("tamanio sigue en 0", lista.obtenerTamanio() === 0);
}

// ---------- Caso 2: eliminar el único nodo ----------
console.log("\nCaso 2: eliminar el único nodo");
{
  const lista = crearLista(["A"]);
  const eliminado = lista.eliminar((a) => a.motivo === "A");

  verificar("devuelve el dato eliminado", eliminado.motivo === "A");
  verificar("cabeza queda en null", lista.cabeza === null);
  verificar("cola queda en null", lista.cola === null);
  verificar("tamanio queda en 0", lista.obtenerTamanio() === 0);
  verificar("estaVacia() es true", lista.estaVacia() === true);
}

// ---------- Caso 3: eliminar la cabeza ----------
console.log("\nCaso 3: eliminar la cabeza");
{
  const lista = crearLista(["A", "B", "C"]);
  const eliminado = lista.eliminar((a) => a.motivo === "A");

  verificar("devuelve el dato A", eliminado.motivo === "A");
  verificar("cabeza ahora es B", lista.cabeza.dato.motivo === "B");
  verificar("cola sigue siendo C", lista.cola.dato.motivo === "C");
  verificar("tamanio es 2", lista.obtenerTamanio() === 2);
  verificar("orden es B,C", orden(lista) === "B,C");
  verificar("cola.siguiente es null", lista.cola.siguiente === null);
}

// ---------- Caso 4: eliminar la cola ----------
console.log("\nCaso 4: eliminar la cola");
{
  const lista = crearLista(["A", "B", "C"]);
  const eliminado = lista.eliminar((a) => a.motivo === "C");

  verificar("devuelve el dato C", eliminado.motivo === "C");
  verificar("cabeza sigue siendo A", lista.cabeza.dato.motivo === "A");
  verificar("cola ahora es B", lista.cola.dato.motivo === "B");
  verificar("tamanio es 2", lista.obtenerTamanio() === 2);
  verificar("orden es A,B", orden(lista) === "A,B");
  verificar("cola.siguiente es null", lista.cola.siguiente === null);

  // Comprobamos que el historial no quedó "cortado"
  lista.agregarAlFinal({ motivo: "D" });
  verificar("al agregar después, el orden es A,B,D", orden(lista) === "A,B,D");
}

// ---------- Caso 5: eliminar algo que no existe ----------
console.log("\nCaso 5: eliminar algo que no existe");
{
  const lista = crearLista(["A", "B", "C"]);
  const eliminado = lista.eliminar((a) => a.motivo === "Z");

  verificar("devuelve null", eliminado === null);
  verificar("cabeza sigue siendo A", lista.cabeza.dato.motivo === "A");
  verificar("cola sigue siendo C", lista.cola.dato.motivo === "C");
  verificar("tamanio sigue en 3", lista.obtenerTamanio() === 3);
  verificar("orden sigue siendo A,B,C", orden(lista) === "A,B,C");
}

// ---------- Caso 6: insertar después de la cola ----------
console.log("\nCaso 6: insertar después de la cola");
{
  const lista = crearLista(["A", "B", "C"]);
  const resultado = lista.insertarDespuesDe(
    (a) => a.motivo === "C",
    { motivo: "D" }
  );

  verificar("devuelve true", resultado === true);
  verificar("cabeza sigue siendo A", lista.cabeza.dato.motivo === "A");
  verificar("cola ahora es D", lista.cola.dato.motivo === "D");
  verificar("tamanio es 4", lista.obtenerTamanio() === 4);
  verificar("orden es A,B,C,D", orden(lista) === "A,B,C,D");
  verificar("cola.siguiente es null", lista.cola.siguiente === null);
}