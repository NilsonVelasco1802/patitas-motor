const Cola = require("../estructuras/Cola");

const TOTAL = 100000;

function crearTurno(i) {
  return {
    mascota: `Mascota ${i}`,
    tutor: `Tutor ${i}`,
    horaLlegada: "08:00",
    motivo: "Consulta general",
  };
}

// --- Cola con nodos ---
const cola = new Cola();

let inicio = performance.now();
for (let i = 0; i < TOTAL; i++) {
  cola.encolar(crearTurno(i));
}
const encolarCola = performance.now() - inicio;

inicio = performance.now();
while (!cola.estaVacia()) {
  cola.desencolar();
}
const desencolarCola = performance.now() - inicio;

// --- Arreglo con push y shift ---
const arreglo = [];

inicio = performance.now();
for (let i = 0; i < TOTAL; i++) {
  arreglo.push(crearTurno(i));
}
const encolarArreglo = performance.now() - inicio;

inicio = performance.now();
while (arreglo.length > 0) {
  arreglo.shift();
}
const desencolarArreglo = performance.now() - inicio;

// --- Resultados ---
console.log(`Turnos: ${TOTAL}`);
console.log("");
console.log("Operación        | Cola (nodos) | Arreglo (push/shift)");
console.log("-----------------|--------------|---------------------");
console.log(`Encolar ${TOTAL}  | ${encolarCola.toFixed(2)} ms | ${encolarArreglo.toFixed(2)} ms`);
console.log(`Desencolar ${TOTAL} | ${desencolarCola.toFixed(2)} ms | ${desencolarArreglo.toFixed(2)} ms`);