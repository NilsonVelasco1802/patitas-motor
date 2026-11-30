// src/catalogo.js
// Catálogo de servicios de Patitas.
// Cada categoría tiene: nombre, servicios (nombre y precio) y subcategorias (misma forma).

const catalogo = {
  nombre: "Patitas",
  servicios: [],
  subcategorias: [
    {
      nombre: "Especializada",
      servicios: [
        { nombre: "Dermatología", precio: 110000 },
        { nombre: "Cardiología", precio: 130000 },
      ],
      subcategorias: [
        {
          nombre: "Oftalmología",
          servicios: [{ nombre: "Examen de ojos", precio: 120000 }],
          subcategorias: [],
        },
      ],
    },
    ,
    {
      nombre: "Cirugías",
      servicios: [],
      subcategorias: [
        {
          nombre: "Esterilización",
          servicios: [
            { nombre: "Gata", precio: 280000 },
            { nombre: "Perra", precio: 350000 },
          ],
          subcategorias: [],
        },
        {
          nombre: "Limpieza dental",
          servicios: [{ nombre: "Con anestesia", precio: 150000 }],
          subcategorias: [],
        },
      ],
    },
    {
      nombre: "Vacunas",
      servicios: [
        { nombre: "Rabia", precio: 45000 },
        { nombre: "Triple felina", precio: 85000 },
      ],
      subcategorias: [],
    },
  ],
};

// Cuenta los servicios de una categoría y de todas sus subcategorías.
function contarServicios(categoria) {
  // Caso base: sin subcategorías solo cuentan sus propios servicios
  if (categoria.subcategorias.length === 0) {
    return categoria.servicios.length;
  }

  // Reducción y combinación: servicios propios + lo que cuenta cada subcategoría
  let total = categoria.servicios.length;
  for (const subcategoria of categoria.subcategorias) {
    total = total + contarServicios(subcategoria);
  }
  return total;
}

// Imprime la categoría y todo lo que tiene debajo, con sangría según el nivel.
function listarCatalogo(categoria, nivel) {
  const sangria = "  ".repeat(nivel);

  // Se imprime primero la categoría y sus servicios propios
  console.log(`${sangria}${categoria.nombre}`);
  for (const servicio of categoria.servicios) {
    console.log(`${sangria}  ${servicio.nombre}: $${servicio.precio.toLocaleString("es-CO")}`);
  }

  // Caso base: sin subcategorías no hay más que recorrer
  if (categoria.subcategorias.length === 0) {
    return;
  }

  // Reducción: cada subcategoría baja un nivel (nivel + 1)
  for (const subcategoria of categoria.subcategorias) {
    listarCatalogo(subcategoria, nivel + 1);
  }
}

// Devuelve cuántos niveles tiene la categoría (contando la categoría misma).
function profundidad(categoria) {
  // Caso base: sin subcategorías solo está ella misma (1 nivel)
  if (categoria.subcategorias.length === 0) {
    return 1;
  }

  // Reducción: se mide la profundidad de cada subcategoría
  let mayor = 0;
  for (const subcategoria of categoria.subcategorias) {
    const p = profundidad(subcategoria);
    if (p > mayor) {
      mayor = p;
    }
  }

  // Combinación: 1 (esta categoría) + la rama más profunda
  return 1 + mayor;
}

module.exports = { catalogo, contarServicios, listarCatalogo, profundidad };
