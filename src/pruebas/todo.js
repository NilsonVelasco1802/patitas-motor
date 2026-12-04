// src/pruebas/todo.js - Pruebas finales de Patitas v1.0
// Se ejecuta con: node src/pruebas/todo.js

const Nodo = require("../estructuras/Nodo");
const ListaEnlazada = require("../estructuras/ListaEnlazada");
const Cola = require("../estructuras/Cola");
const Pila = require("../estructuras/Pila");
const RegistroClinico = require("../dominio/RegistroClinico");
const Recepcion = require("../dominio/Recepcion");
const Editor = require("../dominio/Editor");
const {
  catalogo,
  contarServicios,
  profundidad,
  buscarServicio,
  rutaDeServicio,
  precioPaquete,
} = require("../dominio/catalogo");

let total = 0;
let fallas = 0;

function verificar(descripcion, condicion) {
  total++;
  if (condicion) {
    console.log(`OK     ${descripcion}`);
  } else {
    fallas++;
    console.log(`FALLA  ${descripcion}`);
  }
}

function seccion(nombre) {
  console.log(`\n--- ${nombre} ---`);
}

// ---------- Nodo ----------
seccion("Nodo");
{
  // Normal
  const nodo = new Nodo({ motivo: "A" });
  verificar("Normal: guarda el dato", nodo.dato.motivo === "A");
  // Borde
  verificar("Borde: un nodo nuevo tiene siguiente en null", nodo.siguiente === null);
}

// ---------- ListaEnlazada ----------
seccion("ListaEnlazada");
{
  // Normal
  const lista = new ListaEnlazada();
  lista.agregarAlFinal("B");
  lista.agregarAlFinal("C");
  lista.agregarAlInicio("A");
  verificar("Normal: orden A, B, C", lista.aArreglo().join(",") === "A,B,C");
  verificar("Normal: tamaño 3", lista.obtenerTamanio() === 3);
  verificar("Normal: buscar encuentra B", lista.buscar((d) => d === "B") === "B");

  // Bordes
  const vacia = new ListaEnlazada();
  verificar("Borde: lista nueva está vacía", vacia.estaVacia() === true);
  verificar("Borde: eliminar en lista vacía devuelve null", vacia.eliminar((d) => d === "A") === null);
  verificar("Borde: buscar un dato que no existe devuelve null", lista.buscar((d) => d === "Z") === null);

  const unica = new ListaEnlazada();
  unica.agregarAlFinal("X");
  unica.eliminar((d) => d === "X");
  verificar("Borde: eliminar el único nodo deja cabeza y cola en null", unica.cabeza === null && unica.cola === null);

  const conCola = new ListaEnlazada();
  conCola.agregarAlFinal("A");
  conCola.agregarAlFinal("B");
  conCola.eliminar((d) => d === "B");
  conCola.agregarAlFinal("C");
  verificar("Borde: eliminar la cola y agregar después da A, C", conCola.aArreglo().join(",") === "A,C");
}

// ---------- Cola ----------
seccion("Cola");
{
  // Normal
  const cola = new Cola();
  cola.encolar("Lola");
  cola.encolar("Toby");
  cola.encolar("Mía");
  verificar("Normal: verFrente no saca al primero", cola.verFrente() === "Lola" && cola.tamanio() === 3);
  verificar("Normal: sale primero el que llegó primero (FIFO)", cola.desencolar() === "Lola" && cola.desencolar() === "Toby");

  // Bordes
  const vacia = new Cola();
  verificar("Borde: desencolar en cola vacía devuelve null", vacia.desencolar() === null);
  verificar("Borde: verFrente en cola vacía devuelve null", vacia.verFrente() === null);

  const una = new Cola();
  una.encolar("Solo");
  una.desencolar();
  verificar("Borde: sacar el último deja frente y final en null", una.frente === null && una.final === null);
  una.encolar("Otro");
  verificar("Borde: la cola se puede volver a usar", una.verFrente() === "Otro" && una.tamanio() === 1);
}

// ---------- Pila ----------
seccion("Pila");
{
  // Normal
  const pila = new Pila();
  pila.apilar("A");
  pila.apilar("B");
  pila.apilar("C");
  verificar("Normal: verTope no saca al último", pila.verTope() === "C" && pila.tamanio() === 3);
  verificar("Normal: sale primero el último que entró (LIFO)", pila.desapilar() === "C" && pila.desapilar() === "B");

  // Bordes
  const vacia = new Pila();
  verificar("Borde: desapilar en pila vacía devuelve null", vacia.desapilar() === null);
  verificar("Borde: verTope en pila vacía devuelve null", vacia.verTope() === null);

  const una = new Pila();
  una.apilar("Solo");
  una.desapilar();
  verificar("Borde: al sacar el último la pila queda vacía", una.estaVacia() === true && una.tamanio() === 0);
}

// ---------- RegistroClinico ----------
seccion("RegistroClinico");
{
  // Normal
  const registro = new RegistroClinico();
  registro.registrarAtencion("Lola", { motivo: "A" });
  registro.registrarAtencion("Lola", { motivo: "B" });
  registro.registrarAtencion("Toby", { motivo: "C" });
  verificar("Normal: Lola tiene sus 2 atenciones en orden", registro.obtenerHistorial("Lola").aArreglo().map((a) => a.motivo).join(",") === "A,B");
  verificar("Normal: los historiales no se mezclan", registro.obtenerHistorial("Toby").obtenerTamanio() === 1);

  // Borde
  verificar("Borde: una mascota sin historial devuelve null", registro.obtenerHistorial("Fantasma") === null);
}

// ---------- Recepcion ----------
seccion("Recepcion");
{
  // Normal
  const recepcion = new Recepcion();
  recepcion.registrarLlegada({ mascota: "Toby", tipo: "General" });
  recepcion.registrarLlegada({ mascota: "Max", tipo: "General" });
  recepcion.registrarLlegada({ mascota: "Luna", tipo: "Urgencia" });
  recepcion.registrarLlegada({ mascota: "Kira", tipo: "Urgencia" });
  const orden = [];
  let turno = recepcion.llamarSiguiente();
  while (turno !== null) {
    orden.push(turno.mascota);
    turno = recepcion.llamarSiguiente();
  }
  verificar("Normal: urgencias primero y orden de llegada en cada tipo", orden.join(",") === "Luna,Kira,Toby,Max");

  // Borde
  verificar("Borde: llamarSiguiente con la sala vacía devuelve null", new Recepcion().llamarSiguiente() === null);
}

// ---------- Editor ----------
seccion("Editor");
{
  // Normal
  const editor = new Editor();
  editor.agregar("Lola", { motivo: "A" });
  editor.agregar("Lola", { motivo: "B" });
  editor.deshacer();
  const despues = editor.registro.obtenerHistorial("Lola").aArreglo().map((a) => a.motivo).join(",");
  verificar("Normal: deshacer quita la última atención", despues === "A");
  editor.rehacer();
  const rehecho = editor.registro.obtenerHistorial("Lola").aArreglo().map((a) => a.motivo).join(",");
  verificar("Normal: rehacer la vuelve a poner", rehecho === "A,B");

  // Bordes
  verificar("Borde: deshacer sin acciones devuelve false", new Editor().deshacer() === false);

  const e2 = new Editor();
  e2.agregar("Lola", { motivo: "A" });
  e2.deshacer();
  e2.agregar("Lola", { motivo: "C" });
  verificar("Borde: una acción nueva vacía pilaRehacer", e2.pilaRehacer.tamanio() === 0);
  verificar("Borde: rehacer después de una acción nueva devuelve false", e2.rehacer() === false);

  const e3 = new Editor();
  e3.agregar("Lola", { motivo: "A" });
  const antes = e3.pilaDeshacer.tamanio();
  const resultado = e3.eliminar("Lola", (a) => a.motivo === "Z");
  verificar("Borde: eliminar algo que no existe devuelve null y no apila nada", resultado === null && e3.pilaDeshacer.tamanio() === antes);
}

// ---------- Catálogo ----------
seccion("Catálogo");
{
  // Normal (con el catálogo que incluye Oftalmología y Examen de ojos a $120.000)
  verificar("Normal: contarServicios del catálogo = 10", contarServicios(catalogo) === 10);
  verificar("Normal: profundidad del catálogo = 4", profundidad(catalogo) === 4);
  verificar("Normal: ruta de Gata", rutaDeServicio(catalogo, "Gata").join(",") === "Patitas,Cirugías,Esterilización,Gata");
  verificar("Normal: precioPaquete del catálogo = 1.278.000", precioPaquete(catalogo) === 1278000);

  // Bordes
  verificar("Borde: buscarServicio de un servicio que no existe devuelve null", buscarServicio(catalogo, "Unicornio") === null);
  verificar("Borde: rutaDeServicio de un servicio que no existe devuelve null", rutaDeServicio(catalogo, "Unicornio") === null);

  const hoja = { nombre: "Hoja", servicios: [{ nombre: "a", precio: 10 }], subcategorias: [] };
  verificar("Borde: una categoría sin subcategorías cuenta 1 servicio y profundidad 1", contarServicios(hoja) === 1 && profundidad(hoja) === 1);

  const vacia = { nombre: "Vacía", servicios: [], subcategorias: [] };
  verificar("Borde: una categoría vacía cuenta 0 y su paquete vale 0", contarServicios(vacia) === 0 && precioPaquete(vacia) === 0);
}

// ---------- Resumen ----------
console.log("\n==============================");
console.log(`Pruebas: ${total}   OK: ${total - fallas}   FALLA: ${fallas}`);
console.log(fallas === 0 ? "Todo OK 🐾" : "Hay pruebas con FALLA");