# patitas-motor 🐾

## ¿Qué es el proyecto?

**patitas-motor** es el motor del historial de atenciones veterinarias de la clínica Patitas. Guarda las atenciones de cada mascota (fecha, motivo, veterinario y costo) en **listas enlazadas**, de modo que cada atención apunta a la siguiente y el historial se puede recorrer, consultar y corregir sin dejar la cadena "cortada".

Es un proyecto de práctica para aprender listas enlazadas con nodos en JavaScript.

## Cómo ejecutarlo

Requisitos: **Node.js v20**. No se instala ninguna librería.

Desde la carpeta `patitas-motor`:

```bash
# Reporte de las tres mascotas (historial, número de atenciones, costo total y última vacunación)
node src/reporte.js

# Pruebas de la lista enlazada
node src/pruebas/lista.js

# Pruebas de casos borde (eliminar e insertar)
node src/pruebas/casosBorde.js
```

(Si tus pruebas de casos borde están dentro de `lista.js`, ejecuta solo ese archivo.)

## Estructuras que contiene

| Archivo | Qué es |
|---|---|
| `src/Nodo.js` | Clase `Nodo`: guarda un `dato` (la atención) y `siguiente` (el nodo que sigue, o `null`). |
| `src/ListaEnlazada.js` | Clase `ListaEnlazada`: lista simplemente enlazada con `cabeza`, `cola` y `tamanio`. |
| `src/RegistroClinico.js` | Clase `RegistroClinico`: usa un `Map` con una `ListaEnlazada` por mascota (la clave es el nombre). |
| `src/reporte.js` | Carga los datos de ejemplo y muestra el reporte de cada mascota. |
| `src/pruebas/` | Pruebas manuales de nodos, lista y casos borde. |
| `bitacora.md` | Dibujos, complejidades y comparación entre lista enlazada y arreglo. |

### Métodos de `ListaEnlazada`

| Método | Qué hace | Complejidad |
|---|---|---|
| `agregarAlFinal(dato)` | Agrega una atención al final | O(1) |
| `agregarAlInicio(dato)` | Agrega una atención al inicio | O(1) |
| `recorrer(callback)` | Ejecuta una función con cada atención | O(n) |
| `aArreglo()` | Devuelve las atenciones en un arreglo | O(n) |
| `estaVacia()` | Dice si la lista no tiene nodos | O(1) |
| `obtenerTamanio()` | Devuelve cuántas atenciones hay | O(1) |
| `buscar(condicion)` | Devuelve la primera atención que cumple la condición, o `null` | O(n) |
| `insertarDespuesDe(condicion, dato)` | Inserta una atención después de la primera que cumple la condición | O(n) |
| `eliminar(condicion)` | Elimina la primera atención que cumple la condición y la devuelve, o `null` | O(n) |

### Métodos de `RegistroClinico`

| Método | Qué hace |
|---|---|
| `registrarAtencion(mascota, atencion)` | Crea el historial si no existe y agrega la atención al final |
| `obtenerHistorial(mascota)` | Devuelve la lista de esa mascota, o `null` si no existe |

## Datos de ejemplo

Se cargan 8 atenciones de tres mascotas: Lola (3), Toby (3) y Mía (2).