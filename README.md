# patitas-motor 🐾

Motor de gestión para la clínica veterinaria **Patitas**. Guarda el historial de atenciones de cada mascota, organiza los turnos de la recepción (con prioridad para urgencias), permite corregir errores con deshacer y rehacer, y consulta el catálogo de servicios con sus precios y paquetes.

Está hecho en **JavaScript** (Node.js v20, CommonJS con `require` y `module.exports`) y construye cada estructura de datos con **nodos**, sin librerías externas.

## ¿Qué hace?

- **Historiales:** cada mascota tiene su propia lista enlazada de atenciones (`fecha`, `motivo`, `veterinario`, `costo`).
- **Recepción:** los turnos se atienden por orden de llegada, pero las urgencias pasan antes que las consultas generales.
- **Editor:** registrar y eliminar atenciones, con deshacer y rehacer.
- **Catálogo:** servicios organizados en categorías y subcategorías, con búsqueda, ruta de cada servicio y precio de paquete (10 % de descuento).

## Versiones

| Versión | Qué incluye |
|---|---|
| v0.1 | `Nodo`, `ListaEnlazada`, `RegistroClinico` y reporte de historiales |
| v0.2 | `Cola`, `Recepcion` (dos colas con prioridad), `Pila`, `Editor` y simulación de la mañana |
| v1.0 | Catálogo recursivo, operaciones recursivas sobre la lista, demostración `demo.js` y pruebas finales |

## Cómo ejecutar

Desde la raíz del proyecto:

```
node demo.js
```

La demostración muestra, en secciones numeradas: el catálogo con su jerarquía, la simulación de la mañana con urgencias, la corrección de un error con deshacer y rehacer, los historiales finales y la búsqueda de un servicio con su ruta y el precio de su paquete.

Otros comandos:

```
node src/reporte.js
node src/simulacion.js
```

## Cómo ejecutar las pruebas

La prueba principal reúne un caso normal y al menos un caso borde de cada estructura. Cada verificación muestra `OK` o `FALLA`, y al final imprime un resumen:

```
node src/pruebas/todo.js
```

Pruebas por tema:

| Comando | Qué prueba |
|---|---|
| `node src/pruebas/lista.js` | `ListaEnlazada` y sus casos borde |
| `node src/pruebas/cola.js` | `Cola` (orden FIFO, vacía y un solo elemento) |
| `node src/pruebas/comparacion.js` | `Cola` frente a un arreglo con 100.000 turnos |
| `node src/pruebas/editor.js` | Secuencia de deshacer y rehacer paso a paso |
| `node src/pruebas/catalogo.js` | Búsquedas, rutas, paquetes y rangos del catálogo |
| `node src/pruebas/recursivas.js` | Versiones recursivas de la lista frente a las iterativas |

## Estructura del proyecto

```
patitas-motor/
├── demo.js
├── src/
│   ├── estructuras/
│   │   ├── Nodo.js
│   │   ├── ListaEnlazada.js
│   │   ├── Cola.js
│   │   └── Pila.js
│   ├── dominio/
│   │   ├── RegistroClinico.js
│   │   ├── Recepcion.js
│   │   ├── Editor.js
│   │   └── catalogo.js
│   ├── pruebas/
│   ├── simulacion.js
│   └── reporte.js
├── bitacora.md
└── README.md
```

- `estructuras/`: las estructuras de datos genéricas, construidas con nodos.
- `dominio/`: lo que usa esas estructuras para resolver los problemas de la clínica.
- `pruebas/`: scripts de verificación.

## Estructuras implementadas y su uso en Patitas

| Estructura | Principio | Uso en Patitas |
|---|---|---|
| `Nodo` | Pieza básica: un dato y un enlace al siguiente | Base de todas las demás |
| `ListaEnlazada` | Secuencia ordenada | Historial de cada mascota |
| `Cola` | FIFO (el primero en llegar es el primero en salir) | Turnos de espera |
| `Recepcion` (dos `Cola`) | FIFO por tipo, urgencias primero | Política de atención de la directora |
| `Pila` | LIFO (el último en entrar es el primero en salir) | Acciones para deshacer y rehacer |
| `Editor` (dos `Pila`) | LIFO | Registrar, eliminar, deshacer y rehacer |
| `RegistroClinico` (`Map` + listas) | Asocia cada mascota con su lista | Un historial por mascota |
| Catálogo (recursión) | Cada subcategoría tiene la misma forma que su categoría | Contar, listar, buscar y calcular paquetes |

### `ListaEnlazada` (`src/estructuras/ListaEnlazada.js`)

Propiedades: `cabeza`, `cola` y `tamanio`.

| Método | Qué hace | Costo |
|---|---|---|
| `agregarAlFinal(dato)` | Agrega al final | O(1) |
| `agregarAlInicio(dato)` | Agrega al inicio | O(1) |
| `estaVacia()` | Indica si no tiene nodos | O(1) |
| `obtenerTamanio()` | Cantidad de nodos | O(1) |
| `recorrer(callback)` | Ejecuta el callback con cada dato | O(n) |
| `aArreglo()` | Devuelve los datos en un arreglo | O(n) |
| `buscar(condicion)` | Primer dato que cumple la condición, o `null` | O(n) |
| `insertarDespuesDe(condicion, dato)` | Inserta después del primer nodo que cumple | O(n) |
| `eliminar(condicion)` | Elimina el primer nodo que cumple y devuelve su dato, o `null` | O(n) |
| `imprimirAlReves()` | Imprime de la atención más reciente a la más antigua (recursiva) | O(n) tiempo y O(n) pila |
| `tamanioRecursivo()`, `costoTotalRecursivo()`, `buscarRecursivo(condicion)` | Versiones recursivas, solo para comparar con las iterativas | O(n) tiempo y O(n) pila |

Cada método recursivo usa una función auxiliar que recibe el nodo (`tamanioDesde`, `costoTotalDesde`, `buscarDesde`, `imprimirAlRevesDesde`).

**Versión oficial de cada operación:**

| Operación | Versión oficial | Motivo |
|---|---|---|
| Tamaño | `obtenerTamanio()` | O(1) |
| Costo total | Iterativa con `recorrer` | O(1) de memoria |
| Buscar | `buscar` (iterativa) | O(1) de memoria |
| Imprimir al revés | `imprimirAlReves()` (recursiva) | La iterativa también necesitaría memoria O(n) |

Las versiones recursivas de tamaño, costo y búsqueda se dejan solo como comparación: con listas muy largas la pila de llamadas se desborda (`RangeError: Maximum call stack size exceeded`).

### `Cola` (`src/estructuras/Cola.js`)

Propiedades: `frente`, `final` y `cantidad`.

| Método | Qué hace | Costo |
|---|---|---|
| `encolar(dato)` | Agrega al final de la cola | O(1) |
| `desencolar()` | Saca y devuelve el dato del frente, o `null` si está vacía | O(1) |
| `verFrente()` | Devuelve el dato del frente sin sacarlo, o `null` | O(1) |
| `estaVacia()` | Indica si no hay elementos | O(1) |
| `tamanio()` | Cantidad de elementos | O(1) |

### `Pila` (`src/estructuras/Pila.js`)

Propiedades: `tope` y `cantidad`.

| Método | Qué hace | Costo |
|---|---|---|
| `apilar(dato)` | Pone el dato arriba | O(1) |
| `desapilar()` | Saca y devuelve el dato de arriba, o `null` si está vacía | O(1) |
| `verTope()` | Devuelve el dato de arriba sin sacarlo, o `null` | O(1) |
| `estaVacia()` | Indica si no hay elementos | O(1) |
| `tamanio()` | Cantidad de elementos | O(1) |

### `RegistroClinico` (`src/dominio/RegistroClinico.js`)

Usa un `Map` (`historiales`) con el nombre de la mascota como clave y su propia `ListaEnlazada` como valor.

| Método | Qué hace | Costo |
|---|---|---|
| `registrarAtencion(mascota, atencion)` | Agrega la atención al historial de la mascota (lo crea si no existe) | O(1) |
| `obtenerHistorial(mascota)` | Devuelve la lista de la mascota, o `null` | O(1) |

### `Recepcion` (`src/dominio/Recepcion.js`)

Propiedades: `urgencias` y `generales`, cada una una `Cola`. Cada turno lleva un campo `tipo` (`"Urgencia"` o `"General"`).

| Método | Qué hace | Costo |
|---|---|---|
| `registrarLlegada(turno)` | Manda el turno a `urgencias` si es urgencia, y si no a `generales` | O(1) |
| `llamarSiguiente()` | Llama primero a las urgencias; si no hay, a las generales; `null` si no hay nadie | O(1) |

### `Editor` (`src/dominio/Editor.js`)

Propiedades: `registro` (un `RegistroClinico`), `pilaDeshacer` y `pilaRehacer`. Cada acción se guarda como `{ tipo, mascota, atencion, anterior }`.

| Método | Qué hace | Costo |
|---|---|---|
| `agregar(mascota, atencion)` | Registra la atención y la apila para poder deshacerla | O(1) |
| `eliminar(mascota, condicion)` | Elimina una atención; devuelve la eliminada o `null` | O(n) |
| `deshacer()` | Revierte la última acción; `false` si no hay nada | O(n) |
| `rehacer()` | Vuelve a aplicar la última acción deshecha; `false` si no hay nada | O(n) |

Regla del editor: cuando se hace una acción nueva, `pilaRehacer` se vacía. `deshacer` y `rehacer` solo mueven acciones de una pila a otra.

### Catálogo (`src/dominio/catalogo.js`)

El catálogo es un objeto anidado: cada categoría tiene `nombre`, `servicios` (con `nombre` y `precio`) y `subcategorias` (con la misma forma). Se importa con desestructuración:

```javascript
const { catalogo, contarServicios, buscarServicio } = require("./src/dominio/catalogo");
```

| Función | Qué hace |
|---|---|
| `contarServicios(categoria)` | Cantidad de servicios de la categoría y sus subcategorías |
| `listarCatalogo(categoria, nivel)` | Imprime el catálogo con sangría según el nivel |
| `profundidad(categoria)` | Cantidad de categorías del camino más largo |
| `buscarServicio(categoria, nombre)` | Devuelve el servicio o `null`; se detiene al encontrarlo |
| `rutaDeServicio(categoria, nombre)` | Devuelve la ruta (por ejemplo `Patitas, Cirugías, Esterilización, Gata`) o `null` |
| `sumarServicios(categoria)` | Suma de los precios de todos los servicios de la categoría |
| `precioPaquete(categoria)` | `sumarServicios` con 10 % de descuento, aplicado una sola vez al total |
| `serviciosEnRango(categoria, min, max)` | Todos los servicios con precio entre `min` y `max`, o `[]` |

Todas son recursivas (menos `precioPaquete`, que llama a `sumarServicios`), con tiempo O(n) y pila de llamadas hasta la profundidad del catálogo. Cada una se diseñó con su caso base, su reducción y su combinación (ver `bitacora.md`).

Valores de control del catálogo actual: `contarServicios(catalogo)` = 10, `profundidad(catalogo)` = 4 y `precioPaquete(catalogo)` = 1.278.000.

## Más documentación

El detalle de cómo se diseñó cada pieza (dibujos de nodos, trazas de la pila de llamadas, complejidades y decisiones) está en `bitacora.md`.

## Resumen de complejidades

En las listas, `n` es la cantidad de nodos; en el catálogo, la cantidad de categorías y servicios. En las operaciones recursivas, la última columna indica cuánta memoria usa la pila de llamadas.

| Estructura | Operación | Complejidad | Por qué |
|---|---|---|---|
| `Nodo` | Crear un nodo | O(1) | Solo guarda un dato y un enlace |
| `ListaEnlazada` | `agregarAlFinal` | O(1) | `cola` apunta al último nodo |
| `ListaEnlazada` | `agregarAlInicio` | O(1) | Solo se mueve `cabeza` |
| `ListaEnlazada` | `estaVacia`, `obtenerTamanio` | O(1) | Se lee `cabeza` o `tamanio` |
| `ListaEnlazada` | `recorrer`, `aArreglo` | O(n) | Se visita cada nodo una vez |
| `ListaEnlazada` | `buscar` | O(n) | En el peor caso recorre toda la lista |
| `ListaEnlazada` | `insertarDespuesDe` | O(n) | Hay que buscar el nodo; insertar es O(1) |
| `ListaEnlazada` | `eliminar` | O(n) | Hay que buscar el nodo y su anterior |
| `ListaEnlazada` | `imprimirAlReves` (recursiva) | O(n), pila O(n) | Una llamada por nodo |
| `ListaEnlazada` | `tamanioRecursivo`, `costoTotalRecursivo`, `buscarRecursivo` | O(n), pila O(n) | Una llamada por nodo (solo comparación) |
| `Cola` | `encolar` | O(1) | Solo se toca `final` |
| `Cola` | `desencolar` | O(1) | Solo se toca `frente` |
| `Cola` | `verFrente`, `estaVacia`, `tamanio` | O(1) | Lectura directa |
| `Pila` | `apilar` | O(1) | Solo se toca `tope` |
| `Pila` | `desapilar` | O(1) | Solo se toca `tope` |
| `Pila` | `verTope`, `estaVacia`, `tamanio` | O(1) | Lectura directa |
| `RegistroClinico` | `registrarAtencion` | O(1) | Buscar en el `Map` y `agregarAlFinal` |
| `RegistroClinico` | `obtenerHistorial` | O(1) | Buscar en el `Map` |
| `Recepcion` | `registrarLlegada` | O(1) | Es un `encolar` |
| `Recepcion` | `llamarSiguiente` | O(1) | Es un `desencolar` de una de las dos colas |
| `Editor` | `agregar` | O(1) | `agregarAlFinal` y `apilar` |
| `Editor` | `eliminar` | O(n) | Busca la atención en la lista |
| `Editor` | `deshacer`, `rehacer` | O(n) | Pueden recorrer el historial para quitar o reponer la atención |
| Catálogo | `contarServicios`, `listarCatalogo`, `profundidad` | O(n), pila hasta la profundidad | Cada categoría se visita una vez |
| Catálogo | `sumarServicios`, `precioPaquete`, `serviciosEnRango` | O(n), pila hasta la profundidad | Recorren todo el catálogo |
| Catálogo | `buscarServicio`, `rutaDeServicio` | O(n) en el peor caso, pila hasta la profundidad | Se detienen al encontrar; si no existe, visitan todo |