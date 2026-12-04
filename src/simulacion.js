const Recepcion = require("./dominio/Recepcion")
const Editor = require("./dominio/Editor")

const DURACION = 20; // minutos por atención

// "8:05" -> 485
function aMinutos(hora) {
  const partes = hora.split(":");
  return Number(partes[0]) * 60 + Number(partes[1]);
}

// 485 -> "8:05"
function aTexto(minutos) {
  const h = Math.floor(minutos / 60);
  const m = minutos % 60;
  return h + ":" + (m < 10 ? "0" + m : m);
}

// Las llegadas del sábado, ordenadas por hora
const llegadas = [
  {
    mascota: "Toby",
    tipo: "General",
    horaLlegada: "8:00",
    motivo: "Control de vacunas",
  },
  {
    mascota: "Max",
    tipo: "General",
    horaLlegada: "8:05",
    motivo: "Revisión de piel",
  },
  {
    mascota: "Luna",
    tipo: "Urgencia",
    horaLlegada: "8:10",
    motivo: "Intoxicación",
  },
  {
    mascota: "Simón",
    tipo: "General",
    horaLlegada: "8:20",
    motivo: "Corte de uñas",
  },
  {
    mascota: "Kira",
    tipo: "Urgencia",
    horaLlegada: "8:25",
    motivo: "Herida en pata",
  },
  {
    mascota: "Nala",
    tipo: "General",
    horaLlegada: "8:40",
    motivo: "Desparasitación",
  },
  {
    mascota: "Rocky",
    tipo: "Urgencia",
    horaLlegada: "9:00",
    motivo: "Dificultad para respirar",
  },
];

const recepcion = new Recepcion();
const editor = new Editor();
const atenciones = []; // guarda el resultado de cada atención

let reloj = aMinutos(llegadas[0].horaLlegada); // empieza con la primera llegada
let indice = 0; // próxima llegada por registrar
let atendidos = 0; // cuántos ya se atendieron

while (atendidos < llegadas.length) {
  // 1. Registrar todas las llegadas que ya ocurrieron (<= incluye al que llega justo ahora)
  while (
    indice < llegadas.length &&
    aMinutos(llegadas[indice].horaLlegada) <= reloj
  ) {
    recepcion.registrarLlegada(llegadas[indice]);
    indice++;
  }

  // 2. El consultorio está libre: llamar al siguiente
  const turno = recepcion.llamarSiguiente();

  if (turno === null) {
    // Nadie esperando: el reloj salta a la próxima llegada
    reloj = aMinutos(llegadas[indice].horaLlegada);
  } else {
    const espera = reloj - aMinutos(turno.horaLlegada);
    atenciones.push({
      mascota: turno.mascota,
      tipo: turno.tipo,
      llegada: turno.horaLlegada,
      inicio: aTexto(reloj),
      espera: espera,
    });

    const atencion = {
      motivo: turno.motivo,
      tipo: turno.tipo,
      inicio: aTexto(reloj),
      fin: aTexto(reloj + DURACION),
      espera: espera,
    };

    // Error simulado: la atención de Kira se registra en Luna
    let mascotaRegistrada = turno.mascota;
    if (turno.mascota === "Kira") {
      mascotaRegistrada = "Luna";
    }
    editor.agregar(mascotaRegistrada, atencion);

    // Detectar el error: la mascota registrada no es la del turno
    if (mascotaRegistrada !== turno.mascota) {
      const historialEquivocado =
        editor.registro.obtenerHistorial(mascotaRegistrada);
      console.log(
        `ERROR: la atención de ${turno.mascota} se registró en ${mascotaRegistrada} (${mascotaRegistrada} tiene ${historialEquivocado.obtenerTamanio()} atenciones)`,
      );

      // Corregir con deshacer
      editor.deshacer();
      console.log(
        `Deshacer: ${mascotaRegistrada} vuelve a tener ${historialEquivocado.obtenerTamanio()} atención`,
      );
      console.log(`pilaRehacer tiene ${editor.pilaRehacer.tamanio()} acción`);

      // Registrar la atención correcta
      editor.agregar(turno.mascota, atencion);
      const historialCorrecto = editor.registro.obtenerHistorial(turno.mascota);
      console.log(
        `Correcto: ${turno.mascota} tiene ${historialCorrecto.obtenerTamanio()} atención`,
      );
      console.log(`pilaRehacer tiene ${editor.pilaRehacer.tamanio()} acciones`);
      console.log("");
    }

    reloj = reloj + DURACION;
    atendidos++;
  }
}

// Prueba de seguridad: llamar con la sala vacía
const turnoExtra = recepcion.llamarSiguiente();
if (turnoExtra === null) {
  console.log("Aviso: la sala está vacía, no hay turnos para llamar.");
} else {
  console.log(`Se llamó a ${turnoExtra.mascota}`);
}

// Resultado
console.log("Orden de atención del sábado:");
for (let i = 0; i < atenciones.length; i++) {
  const a = atenciones[i];
  console.log(
    `${i + 1}. ${a.mascota} (${a.tipo}) llegó ${a.llegada}, inicia ${a.inicio}, espera ${a.espera} min`,
  );
}

// Reporte: llegada, atención y espera de cada mascota
console.log("Reporte de la mañana del sábado");
console.log(
  "Mascota".padEnd(10) +
    "Llegada".padEnd(10) +
    "Atención".padEnd(10) +
    "Espera",
);
console.log("-".repeat(40));

for (let i = 0; i < atenciones.length; i++) {
  const a = atenciones[i];
  console.log(
    a.mascota.padEnd(10) +
      a.llegada.padEnd(10) +
      a.inicio.padEnd(10) +
      a.espera +
      " min",
  );
}

// Promedios de espera por tipo
let sumaUrgencias = 0;
let cantidadUrgencias = 0;
let sumaGenerales = 0;
let cantidadGenerales = 0;

for (let i = 0; i < atenciones.length; i++) {
  const a = atenciones[i];
  if (a.tipo === "Urgencia") {
    sumaUrgencias = sumaUrgencias + a.espera;
    cantidadUrgencias++;
  } else {
    sumaGenerales = sumaGenerales + a.espera;
    cantidadGenerales++;
  }
}

// Se evita dividir entre 0 si no hubo atenciones de ese tipo
const promedioUrgencias =
  cantidadUrgencias > 0 ? sumaUrgencias / cantidadUrgencias : 0;
const promedioGenerales =
  cantidadGenerales > 0 ? sumaGenerales / cantidadGenerales : 0;

console.log("");
console.log("Espera promedio");
console.log(
  `Urgencias (${cantidadUrgencias}): ${promedioUrgencias.toFixed(1)} min`,
);
console.log(
  `Generales (${cantidadGenerales}): ${promedioGenerales.toFixed(1)} min`,
);

console.log("");
console.log("Historiales registrados:");
for (const mascota of editor.registro.historiales.keys()) {
  const historial = editor.registro.obtenerHistorial(mascota);
  console.log(`${mascota}: ${historial.obtenerTamanio()} atención(es)`);
}
console.log(`Acciones en pilaDeshacer: ${editor.pilaDeshacer.tamanio()}`);


console.log("");
console.log("Historial actualizado de las mascotas atendidas");
console.log("-".repeat(40));

for (const mascota of editor.registro.historiales.keys()) {
  const historial = editor.registro.obtenerHistorial(mascota);
  console.log(`${mascota} (${historial.obtenerTamanio()} atención):`);

  historial.recorrer((atencion) => {
    console.log(`  - ${atencion.motivo} (${atencion.tipo}), ${atencion.inicio} a ${atencion.fin}, espera ${atencion.espera} min`);
  });
}

console.log("");
console.log(`Acciones en pilaDeshacer: ${editor.pilaDeshacer.tamanio()}`);