const ListaEnlazada = require("../estructuras/ListaEnlazada")

// ---- Lista de 100.000 atenciones generadas ----
const lista = new ListaEnlazada();
for (let i = 1; i <= 100000; i++) {
  lista.agregarAlFinal({ fecha: "01/01", motivo: `Atención ${i}`, costo: 1000 });
}

console.log(`Atenciones en la lista: ${lista.obtenerTamanio()}`);

// ---- Versión iterativa: sirve de control ----
let contador = 0;
lista.recorrer(() => {
  contador++;
});
console.log(`Contadas con recorrer (iterativo): ${contador}`);

// ---- Versión recursiva ----
try {
  console.log(`tamanioRecursivo: ${lista.tamanioRecursivo()}`);
} catch (error) {
  console.log(`❌ tamanioRecursivo falló: ${error.name}: ${error.message}`);
}