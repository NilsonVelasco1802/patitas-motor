const { catalogo, buscarServicio, rutaDeServicio, precioPaquete, serviciosEnRango } = require("../dominio/catalogo");

function verificar(descripcion, obtenido, esperado) {
  const ok = JSON.stringify(obtenido) === JSON.stringify(esperado);
  console.log(`${ok ? "✅" : "❌"} ${descripcion}`);
  if (!ok) {
    console.log("   esperado:", JSON.stringify(esperado));
    console.log("   obtenido:", JSON.stringify(obtenido));
  }
}

const vacunas = catalogo.subcategorias[2];
const oftalmologia = catalogo.subcategorias[0].subcategorias[0].subcategorias[0];
const categoriaVacia = { nombre: "Vacía", servicios: [], subcategorias: [] };

// buscarServicio
verificar("buscarServicio: Rabia (primer nivel)", buscarServicio(catalogo, "Rabia"), { nombre: "Rabia", precio: 45000 });
verificar("buscarServicio: Examen de ojos (más profundo)", buscarServicio(catalogo, "Examen de ojos"), { nombre: "Examen de ojos", precio: 120000 });
verificar("buscarServicio: Unicornio (no existe)", buscarServicio(catalogo, "Unicornio"), null);

// rutaDeServicio
verificar("rutaDeServicio: Rabia (primer nivel)", rutaDeServicio(catalogo, "Rabia"), ["Patitas", "Vacunas", "Rabia"]);
verificar("rutaDeServicio: Examen de ojos (más profundo)", rutaDeServicio(catalogo, "Examen de ojos"), ["Patitas", "Consultas", "Especializada", "Oftalmología", "Examen de ojos"]);
verificar("rutaDeServicio: Unicornio (no existe)", rutaDeServicio(catalogo, "Unicornio"), null);

// precioPaquete
verificar("precioPaquete: Vacunas (primer nivel)", precioPaquete(vacunas), 117000);
verificar("precioPaquete: Oftalmología (más profunda)", precioPaquete(oftalmologia), 108000);
verificar("precioPaquete: categoría vacía", precioPaquete(categoriaVacia), 0);

// serviciosEnRango
verificar("serviciosEnRango: solo Rabia", serviciosEnRango(catalogo, 40000, 50000), [{ nombre: "Rabia", precio: 45000 }]);
verificar("serviciosEnRango: solo Examen de ojos", serviciosEnRango(catalogo, 120000, 120000), [{ nombre: "Examen de ojos", precio: 120000 }]);
verificar("serviciosEnRango: rango sin servicios", serviciosEnRango(catalogo, 1, 10), []);