const Cola = require("../estructuras/Cola")

function verificar(descripcion, condicion) {
  console.log(condicion ? `✅ ${descripcion}` : `❌ ${descripcion}`);
}

// Cinco turnos de ejemplo
const turnos = [
  { mascota: "Lola", tutor: "Ana Gómez", horaLlegada: "08:00", motivo: "Vacunación anual" },
  { mascota: "Toby", tutor: "Carlos Ruiz", horaLlegada: "08:10", motivo: "Cojera" },
  { mascota: "Mía", tutor: "Laura Pérez", horaLlegada: "08:15", motivo: "Control posquirúrgico" },
  { mascota: "Rocky", tutor: "Pedro Díaz", horaLlegada: "08:25", motivo: "Limpieza dental" },
  { mascota: "Luna", tutor: "Sofía Torres", horaLlegada: "08:30", motivo: "Control de peso" },
];

const cola = new Cola();

// 1. Cola nueva
verificar("cola nueva está vacía", cola.estaVacia());
verificar("verFrente en cola vacía devuelve null", cola.verFrente() === null);

// 2. Encolar los cinco turnos
for (const turno of turnos) {
  cola.encolar(turno);
}
verificar("después de encolar 5, el tamaño es 5", cola.tamanio() === 5);
verificar("la cola ya no está vacía", !cola.estaVacia());
verificar("verFrente es Lola (la primera en llegar)", cola.verFrente().mascota === "Lola");
verificar("verFrente no saca al turno (tamaño sigue en 5)", cola.tamanio() === 5);

// 3. Desencolar: debe salir en el mismo orden de llegada (FIFO)
const ordenEsperado = ["Lola", "Toby", "Mía", "Rocky", "Luna"];
let ordenCorrecto = true;

for (let i = 0; i < ordenEsperado.length; i++) {
  const turno = cola.desencolar();
  console.log(`   Sale: ${turno.mascota} (${turno.tutor}) - ${turno.horaLlegada} - ${turno.motivo}`);
  if (turno.mascota !== ordenEsperado[i]) {
    ordenCorrecto = false;
  }
}
verificar("los turnos salen en orden de llegada (FIFO)", ordenCorrecto);

// 4. Cola vacía al final
verificar("al sacar los 5, la cola queda vacía", cola.estaVacia());
verificar("tamaño final es 0", cola.tamanio() === 0);
verificar("frente es null", cola.frente === null);
verificar("final es null", cola.final === null);
verificar("desencolar en cola vacía devuelve null", cola.desencolar() === null);