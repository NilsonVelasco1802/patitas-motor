// demo.js - Demostración del motor Patitas v1.0
// Se ejecuta con: node demo.js

<<<<<<< HEAD
const Recepcion = require("./src/dominio/Recepcion");
const Editor = require("./src/dominio/Editor");
=======
const Recepcion = require("./src/Recepcion");
const Editor = require("./src/Editor");
>>>>>>> 8c3ab0dfbe993bbbda309d49705af326206060d8
const {
  catalogo,
  contarServicios,
  listarCatalogo,
  profundidad,
  buscarServicio,
  rutaDeServicio,
  precioPaquete,
<<<<<<< HEAD
} = require("./src/dominio/catalogo");
=======
} = require("./src/catalogo");
>>>>>>> 8c3ab0dfbe993bbbda309d49705af326206060d8

// ---------- Auxiliares ----------
function titulo(numero, texto) {
  console.log("\n==============================================");
  console.log(`${numero}. ${texto}`);
  console.log("==============================================");
}

function aMinutos(hora) {
  const partes = hora.split(":");
  return Number(partes[0]) * 60 + Number(partes[1]);
}

function aTexto(minutos) {
  const h = Math.floor(minutos / 60);
  const m = minutos % 60;
  return `${h}:${m < 10 ? "0" + m : m}`;
}

const DURACION = 20;

// ---------- 1. Catálogo de servicios ----------
titulo(1, "Catálogo de servicios con su jerarquía");
listarCatalogo(catalogo, 0);
console.log(`\nServicios en total: ${contarServicios(catalogo)}`);
console.log(`Profundidad del catálogo: ${profundidad(catalogo)}`);

// ---------- 2. Simulación de la mañana ----------
titulo(2, "Simulación de la mañana del sábado (urgencias primero)");

const llegadas = [
  { mascota: "Toby", tipo: "General", horaLlegada: "8:00", motivo: "Control de vacunas" },
  { mascota: "Max", tipo: "General", horaLlegada: "8:05", motivo: "Revisión de piel" },
  { mascota: "Luna", tipo: "Urgencia", horaLlegada: "8:10", motivo: "Intoxicación" },
  { mascota: "Simón", tipo: "General", horaLlegada: "8:20", motivo: "Corte de uñas" },
  { mascota: "Kira", tipo: "Urgencia", horaLlegada: "8:25", motivo: "Herida en pata" },
  { mascota: "Nala", tipo: "General", horaLlegada: "8:40", motivo: "Desparasitación" },
  { mascota: "Rocky", tipo: "Urgencia", horaLlegada: "9:00", motivo: "Dificultad para respirar" },
];

const recepcion = new Recepcion();
const editor = new Editor();

let reloj = aMinutos(llegadas[0].horaLlegada);
let indice = 0;
let atendidos = 0;

console.log("Orden  Mascota   Tipo       Llegó  Inicia  Espera");

while (atendidos < llegadas.length) {
  // Registrar todas las llegadas que ya ocurrieron (<= reloj)
  while (indice < llegadas.length && aMinutos(llegadas[indice].horaLlegada) <= reloj) {
    recepcion.registrarLlegada(llegadas[indice]);
    indice++;
  }

  const turno = recepcion.llamarSiguiente();

  if (turno === null) {
    // Sala vacía: el reloj salta a la próxima llegada
    if (indice < llegadas.length) {
      reloj = aMinutos(llegadas[indice].horaLlegada);
    }
  } else {
    const espera = reloj - aMinutos(turno.horaLlegada);
    const atencion = {
      motivo: turno.motivo,
      tipo: turno.tipo,
      inicio: aTexto(reloj),
      fin: aTexto(reloj + DURACION),
      espera: espera,
    };
    editor.agregar(turno.mascota, atencion);
    atendidos++;

    console.log(
      `${atendidos}      ${turno.mascota.padEnd(9)} ${turno.tipo.padEnd(10)} ` +
        `${turno.horaLlegada.padEnd(6)} ${aTexto(reloj).padEnd(7)} ${espera} min`
    );
    reloj = reloj + DURACION;
  }
}

console.log(`\nAtenciones registradas en pilaDeshacer: ${editor.pilaDeshacer.tamanio()}`);

// ---------- 3. Corrección con deshacer y rehacer ----------
titulo(3, "Corrección de un error con deshacer y rehacer");

// La recepcionista registra por error una atención de Rocky en Nala.
// (Atención inventada solo para la demostración)
const atencionNueva = {
  motivo: "Control de oxígeno",
  tipo: "Urgencia",
  inicio: "9:20",
  fin: "9:40",
  espera: 0,
};

editor.agregar("Nala", atencionNueva);
console.log(`ERROR: la atención de Rocky se registró en Nala (Nala tiene ${editor.registro.obtenerHistorial("Nala").obtenerTamanio()} atenciones)`);

editor.deshacer();
console.log(`Deshacer: Nala vuelve a tener ${editor.registro.obtenerHistorial("Nala").obtenerTamanio()} atención`);
console.log(`pilaRehacer tiene ${editor.pilaRehacer.tamanio()} acción`);

editor.rehacer();
console.log(`Rehacer: la atención vuelve a Nala (Nala tiene ${editor.registro.obtenerHistorial("Nala").obtenerTamanio()} atenciones)`);

editor.deshacer();
console.log(`Deshacer otra vez: Nala tiene ${editor.registro.obtenerHistorial("Nala").obtenerTamanio()} atención`);

editor.agregar("Rocky", atencionNueva);
console.log(`Correcto: Rocky tiene ${editor.registro.obtenerHistorial("Rocky").obtenerTamanio()} atenciones`);
console.log(`pilaRehacer tiene ${editor.pilaRehacer.tamanio()} acciones (una acción nueva la vació)`);
console.log(`¿Se puede rehacer ahora? ${editor.rehacer()}`);

// ---------- 4. Historiales finales ----------
titulo(4, "Historiales finales de las mascotas");

for (const mascota of editor.registro.historiales.keys()) {
  const historial = editor.registro.obtenerHistorial(mascota);
  console.log(`${mascota} (${historial.obtenerTamanio()} atenciones)`);
  historial.recorrer((atencion) => {
    console.log(`  - ${atencion.motivo} (${atencion.tipo}), ${atencion.inicio} a ${atencion.fin}, espera ${atencion.espera} min`);
  });
}

// ---------- 5. Búsqueda de un servicio, ruta y paquete ----------
titulo(5, "Búsqueda de un servicio con su ruta y precio de paquete");

const nombreBuscado = "Gata";
const servicio = buscarServicio(catalogo, nombreBuscado);
const ruta = rutaDeServicio(catalogo, nombreBuscado);

if (servicio === null) {
  console.log(`El servicio "${nombreBuscado}" no existe en el catálogo.`);
} else {
  console.log(`Servicio: ${servicio.nombre}`);
  console.log(`Precio: $${servicio.precio.toLocaleString("es-CO")}`);
  console.log(`Ruta: ${ruta.join(" > ")}`);

  // La categoría principal es el segundo elemento de la ruta (ruta[0] es la raíz)
  let categoriaPrincipal = null;
  for (const sub of catalogo.subcategorias) {
    if (sub.nombre === ruta[1]) {
      categoriaPrincipal = sub;
    }
  }
  console.log(
    `Paquete completo de ${categoriaPrincipal.nombre} (10 % de descuento): ` +
      `$${precioPaquete(categoriaPrincipal).toLocaleString("es-CO")}`
  );
}

console.log(`Paquete de todo el catálogo (10 % de descuento): $${precioPaquete(catalogo).toLocaleString("es-CO")}`);

console.log("\nFin de la demostración. Patitas v1.0 🐾");