const RegistroClinico = require("../dominio/RegistroClinico");

function verificar(descripcion, condicion) {
  console.log(`${condicion ? "✅" : "❌"} ${descripcion}`);
}

// ---- Datos: 8 atenciones de las tres mascotas ----
const registro = new RegistroClinico();

registro.registrarAtencion("Lola", { fecha: "02/02", motivo: "Vacunación anual", costo: 85000 });
registro.registrarAtencion("Lola", { fecha: "15/03", motivo: "Control de peso", costo: 40000 });
registro.registrarAtencion("Lola", { fecha: "20/05", motivo: "Limpieza dental", costo: 150000 });

registro.registrarAtencion("Toby", { fecha: "10/01", motivo: "Consulta por cojera", costo: 60000 });
registro.registrarAtencion("Toby", { fecha: "12/01", motivo: "Radiografía de pata", costo: 120000 });
registro.registrarAtencion("Toby", { fecha: "05/04", motivo: "Vacunación anual", costo: 85000 });

registro.registrarAtencion("Mía", { fecha: "18/02", motivo: "Esterilización", costo: 280000 });
registro.registrarAtencion("Mía", { fecha: "25/02", motivo: "Control posquirúrgico", costo: 0 });

// Condiciones de búsqueda: una que existe en algunas, una que no existe en ninguna
const buscaVacuna = (a) => a.motivo === "Vacunación anual";
const buscaCirugia = (a) => a.motivo === "Cirugía";

// Costos esperados a mano (del Reto 4)
const costoEsperado = { Lola: 275000, Toby: 265000, "Mía": 280000 };

for (const mascota of registro.historiales.keys()) {
  const historial = registro.obtenerHistorial(mascota);
  console.log(`\n--- ${mascota} ---`);

  // 1. Tamaño
  verificar(
    `tamaño: recursivo (${historial.tamanioRecursivo()}) = iterativo (${historial.obtenerTamanio()})`,
    historial.tamanioRecursivo() === historial.obtenerTamanio()
  );

  // 2. Costo total (la versión iterativa suma con recorrer)
  let costoIterativo = 0;
  historial.recorrer((atencion) => {
    costoIterativo += atencion.costo;
  });
  verificar(
    `costo: recursivo (${historial.costoTotalRecursivo()}) = iterativo (${costoIterativo}) = esperado (${costoEsperado[mascota]})`,
    historial.costoTotalRecursivo() === costoIterativo &&
      costoIterativo === costoEsperado[mascota]
  );

  // 3. Búsqueda: una que existe en algunas mascotas y una que no existe
  verificar(
    "buscar 'Vacunación anual': recursivo = iterativo",
    historial.buscarRecursivo(buscaVacuna) === historial.buscar(buscaVacuna)
  );
  verificar(
    "buscar 'Cirugía' (no existe): recursivo = iterativo = null",
    historial.buscarRecursivo(buscaCirugia) === null &&
      historial.buscar(buscaCirugia) === null
  );

  // 4. Imprimir al revés: se capturan las líneas que imprime el método
  const lineasRecursivo = [];
  const consoleLogOriginal = console.log;
  console.log = (linea) => lineasRecursivo.push(linea);
  historial.imprimirAlReves();
  console.log = consoleLogOriginal;

  const lineasIterativo = historial
    .aArreglo()
    .reverse()
    .map((a) => `${a.fecha} - ${a.motivo}`);

  verificar(
    "imprimir al revés: mismas líneas y mismo orden que aArreglo().reverse()",
    lineasRecursivo.join("|") === lineasIterativo.join("|")
  );
}