const RegistroClinico = require("./dominio/RegistroClinico")

const registro = new RegistroClinico();

// 1. Cargar los datos de la tabla
registro.registrarAtencion("Lola", { fecha: "02/02", motivo: "Vacunación anual", veterinario: "Dra. Ríos", costo: 85000 });
registro.registrarAtencion("Lola", { fecha: "15/03", motivo: "Control de peso", veterinario: "Dr. Gómez", costo: 40000 });
registro.registrarAtencion("Lola", { fecha: "20/05", motivo: "Limpieza dental", veterinario: "Dra. Ríos", costo: 150000 });

registro.registrarAtencion("Toby", { fecha: "10/01", motivo: "Consulta por cojera", veterinario: "Dr. Gómez", costo: 60000 });
registro.registrarAtencion("Toby", { fecha: "12/01", motivo: "Radiografía de pata", veterinario: "Dr. Gómez", costo: 120000 });
registro.registrarAtencion("Toby", { fecha: "05/04", motivo: "Vacunación anual", veterinario: "Dra. Ríos", costo: 85000 });

registro.registrarAtencion("Mía", { fecha: "18/02", motivo: "Esterilización", veterinario: "Dra. Ríos", costo: 280000 });
registro.registrarAtencion("Mía", { fecha: "25/02", motivo: "Control posquirúrgico", veterinario: "Dra. Ríos", costo: 0 });

// 2. Mostrar el reporte de cada mascota
for (const mascota of registro.historiales.keys()) {
  const historial = registro.obtenerHistorial(mascota);
  let total = 0;

  console.log(`\n=== ${mascota} ===`);

  historial.recorrer((atencion) => {
    console.log(`${atencion.fecha} | ${atencion.motivo} | ${atencion.veterinario} | $${atencion.costo}`);
    total += atencion.costo;
  });

  console.log(`Atenciones: ${historial.obtenerTamanio()}`);
  console.log(`Costo total: $${total}`);

  historial.recorrer((atencion) => {
  console.log("motivo guardado:", JSON.stringify(atencion.motivo));
});

  let ultimaVacunacion = null;

  historial.recorrer((atencion) => {
    if (atencion.motivo === "Vacunación anual") {
      ultimaVacunacion = atencion; // se sobrescribe: al final queda la última
    }
  });

  if (ultimaVacunacion) {
    console.log(`Última vacunación: ${ultimaVacunacion.fecha}`);
  } else {
    console.log("Última vacunación: sin registro");
  }
}