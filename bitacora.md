# patitas-motor 🐾

## ¿Qué es el proyecto?

**patitas-motor** es el motor del historial de atenciones veterinarias de la clínica Patitas. Guarda las atenciones de cada mascota (fecha, motivo, veterinario y costo) en **listas enlazadas**, de modo que cada atención apunta a la siguiente y el historial se puede recorrer, consultar y corregir sin dejar la cadena "cortada".

Desde la **v0.2** también maneja la recepción: una **cola** de turnos, una **cola de urgencias con prioridad** y una **pila** para deshacer y rehacer acciones.

Es un proyecto de práctica para aprender estructuras de datos con nodos en JavaScript (listas enlazadas, colas y pilas).

## Versiones

- **v0.1:** `Nodo`, `ListaEnlazada`, `RegistroClinico` y el reporte de historiales.
- **v0.2 (recepción):**
  - Cola de turnos (FIFO).
  - Dos colas con prioridad: las urgencias se atienden antes que las consultas generales, y cada tipo respeta su orden de llegada.
  - Deshacer y rehacer con dos pilas (LIFO).
  - Simulación de la mañana del sábado que integra todo.

## Cómo ejecutarlo

Requisitos: **Node.js v20**. No se instala ninguna librería.

Desde la carpeta `patitas-motor`:

```bash
# Simulación de la mañana del sábado (v0.2)
node src/simulacion.js

# Reporte de las tres mascotas (historial, número de atenciones, costo total y última vacunación)
node src/reporte.js

# Pruebas de la lista enlazada (incluye los casos borde)
node src/pruebas/lista.js

# Pruebas de la cola
node src/pruebas/cola.js

# Pruebas de deshacer y rehacer
node src/pruebas/editor.js

# Comparación de tiempos entre la cola y un arreglo
node src/pruebas/comparacion.js
```

### Qué hace la simulación

`node src/simulacion.js` simula la mañana del sábado con un consultorio y 20 minutos por atención:

1. Las mascotas llegan y se atienden con la política de urgencias.
2. Cada atención terminada queda en el historial de la mascota a través del `Editor`.
3. Se simula un error de la recepcionista (la atención de Kira se registra en Luna), se detecta y se corrige con deshacer; luego se registra en la mascota correcta.
4. Si se intenta llamar al siguiente con la sala vacía, el sistema muestra un aviso y no falla.
5. Al final se muestra el reporte de atención (orden, llegada, inicio y espera), la espera promedio por tipo y el historial actualizado de cada mascota.

## Estructuras que contiene

| Archivo | Qué es |
|---|---|
| `src/Nodo.js` | Clase `Nodo`: guarda un `dato` (la atención) y `siguiente` (el nodo que sigue, o `null`). |
| `src/ListaEnlazada.js` | Clase `ListaEnlazada`: lista simplemente enlazada con `cabeza`, `cola` y `tamanio`. |
| `src/RegistroClinico.js` | Clase `RegistroClinico`: usa un `Map` con una `ListaEnlazada` por mascota (la clave es el nombre). |
| `src/Cola.js` | Clase `Cola`: cola FIFO con `frente`, `final` y `cantidad`. |
| `src/Recepcion.js` | Clase `Recepcion`: dos `Cola` (`urgencias` y `generales`) y la regla de prioridad. |
| `src/Pila.js` | Clase `Pila`: pila LIFO con `tope` y `cantidad`. |
| `src/Editor.js` | Clase `Editor`: registra y elimina atenciones con deshacer y rehacer (dos `Pila`). |
| `src/simulacion.js` | Simulación de la mañana del sábado con reloj en minutos. |
| `src/reporte.js` | Carga los datos de ejemplo y muestra el reporte de cada mascota. |
| `src/pruebas/lista.js` | Pruebas manuales de la lista enlazada. |
| `src/pruebas/cola.js` | Pruebas manuales de la cola. |
| `src/pruebas/editor.js` | Secuencia de prueba de deshacer y rehacer, con verificación paso a paso. |
| `src/pruebas/comparacion.js` | Mide cola vs arreglo con 100.000 turnos. |
| `bitacora.md` | Dibujos, trazas, complejidades y comparaciones de cada reto. |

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

### Métodos de `Cola`

| Método | Qué hace | Complejidad |
|---|---|---|
| `encolar(dato)` | Agrega un turno al final de la cola | O(1) |
| `desencolar()` | Saca y devuelve el turno del frente, o `null` si está vacía | O(1) |
| `verFrente()` | Devuelve el turno del frente sin sacarlo, o `null` | O(1) |
| `estaVacia()` | Dice si la cola no tiene turnos | O(1) |
| `tamanio()` | Devuelve cuántos turnos esperan | O(1) |

### Métodos de `Recepcion`

| Método | Qué hace | Complejidad |
|---|---|---|
| `registrarLlegada(turno)` | Manda el turno a `urgencias` si su `tipo` es `"Urgencia"`; si no, a `generales` | O(1) |
| `llamarSiguiente()` | Devuelve el siguiente turno (urgencias primero) o `null` si no hay nadie esperando | O(1) |

### Métodos de `Pila`

| Método | Qué hace | Complejidad |
|---|---|---|
| `apilar(dato)` | Agrega un dato arriba de la pila | O(1) |
| `desapilar()` | Saca y devuelve el dato del tope, o `null` si está vacía | O(1) |
| `verTope()` | Devuelve el dato del tope sin sacarlo, o `null` | O(1) |
| `estaVacia()` | Dice si la pila no tiene datos | O(1) |
| `tamanio()` | Devuelve cuántos datos hay | O(1) |

### Métodos de `Editor`

| Método | Qué hace | Complejidad |
|---|---|---|
| `agregar(mascota, atencion)` | Registra la atención, la apila en `pilaDeshacer` y vacía `pilaRehacer` | O(1) |
| `eliminar(mascota, condicion)` | Elimina la atención, la apila en `pilaDeshacer` y vacía `pilaRehacer`; devuelve la atención o `null` | O(n) |
| `deshacer()` | Revierte la última acción y la pasa a `pilaRehacer`; devuelve `true` o `false` | O(n) |
| `rehacer()` | Vuelve a aplicar la última acción deshecha; devuelve `true` o `false` | O(n) |

Regla del editor: una acción nueva vacía `pilaRehacer`; deshacer y rehacer no.

## Resumen de estructuras

| Estructura | Principio | Uso en Patitas |
|---|---|---|
| `ListaEnlazada` | Secuencial | Historial de cada mascota |
| `Cola` | FIFO | Turnos de espera |
| `Recepcion` (dos `Cola`) | FIFO por tipo, urgencias primero | Política de atención |
| `Pila` | LIFO | Acciones para deshacer y rehacer |
| `Editor` (dos `Pila`) | LIFO | Corregir errores de la recepcionista |

## Datos de ejemplo

**Reporte (v0.1):** se cargan 8 atenciones de tres mascotas: Lola (3), Toby (3) y Mía (2).

**Simulación (v0.2):** mañana del sábado con 7 llegadas.

| Hora | Mascota | Tipo | Motivo |
|---|---|---|---|
| 8:00 | Toby | General | Control de vacunas |
| 8:05 | Max | General | Revisión de piel |
| 8:10 | Luna | Urgencia | Intoxicación |
| 8:20 | Simón | General | Corte de uñas |
| 8:25 | Kira | Urgencia | Herida en pata |
| 8:40 | Nala | General | Desparasitación |
| 9:00 | Rocky | Urgencia | Dificultad para respirar |

Orden de atención: Toby, Luna, Kira, Rocky, Max, Simón, Nala. Espera promedio: urgencias 8,3 min y generales 58,8 min.

## Reto 9, mini reto 2: diseño de las funciones recursivas del catálogo (antes de programar)

**Idea general:** cada subcategoría tiene la misma forma que la categoría que la contiene (`nombre`, `servicios`, `subcategorias`). Por eso una función puede resolver **su propia categoría** y llamarse a sí misma **una vez por cada subcategoría**.

Para cada función se define:
- **Caso base:** cuándo la función responde sin llamarse más.
- **Reducción:** cómo se acerca al caso base (el problema se hace más pequeño).
- **Combinación:** cómo se juntan los resultados de las llamadas con lo de la categoría actual.

> Los nombres de las funciones son provisionales; se ajustan cuando se programen en los siguientes mini retos.

---

### 1. `contarServicios(categoria)`: cuántos servicios hay en total

| Parte | Diseño |
|---|---|
| **Caso base** | Una categoría **sin subcategorías** (`subcategorias.length === 0`). Su total es solo `categoria.servicios.length`, sin llamadas. |
| **Reducción** | Se llama a la función con **cada subcategoría**, que es una categoría más pequeña (un nivel más abajo). Con cada llamada se baja un nivel hasta llegar a categorías sin subcategorías. |
| **Combinación** | **Sumar:** `servicios de esta categoría + la suma de contarServicios(sub) de cada subcategoría`. |

**Resultado esperado a mano:**

| Categoría | Servicios propios | Total con subcategorías |
|---|---|---|
| Especializada | 2 | 2 |
| Consultas | 2 | 2 + 2 = 4 |
| Esterilización | 2 | 2 |
| Limpieza dental | 1 | 1 |
| Cirugías | 0 | 0 + 2 + 1 = 3 |
| Vacunas | 2 | 2 |
| **Patitas** | 0 | 4 + 3 + 2 = **9** |

---

### 2. `listarServicios(categoria, nivel)`: mostrar los servicios con su jerarquía

Recibe un segundo dato, `nivel` (0 para la raíz), que sirve para dejar sangría y que se vea en qué nivel está cada cosa.

| Parte | Diseño |
|---|---|
| **Caso base** | Una categoría **sin subcategorías** (`subcategorias.length === 0`). Solo imprime su nombre y sus servicios, y termina sin llamadas. |
| **Reducción** | Se llama a la función con **cada subcategoría** y con `nivel + 1`. Así la categoría baja un nivel y la sangría aumenta. |
| **Combinación** | **No hay valor que combinar:** la función solo imprime. El orden se logra imprimiendo primero el nombre de la categoría y sus servicios, y **después** recorriendo las subcategorías en el orden en que están. |

**Salida esperada a mano** (la sangría crece con el nivel):

```
Patitas
  Consultas
    Consulta general: $60.000
    Consulta a domicilio: $90.000
    Especializada
      Dermatología: $110.000
      Cardiología: $130.000
  Cirugías
    Esterilización
      Gata: $280.000
      Perra: $350.000
    Limpieza dental
      Con anestesia: $150.000
  Vacunas
    Rabia: $45.000
    Triple felina: $85.000
```

---

### 3. `calcularProfundidad(categoria)`: cuántos niveles tiene el catálogo

**Definición usada:** la profundidad cuenta las **categorías** del camino más largo desde la categoría que se recibe hasta una sin subcategorías. Una categoría sin subcategorías tiene profundidad 1.

| Parte | Diseño |
|---|---|
| **Caso base** | Una categoría **sin subcategorías** (`subcategorias.length === 0`). Devuelve **1** (ella misma). |
| **Reducción** | Se llama a la función con **cada subcategoría**, un nivel más abajo. |
| **Combinación** | **Quedarse con el mayor y sumar 1:** `1 + la profundidad más grande entre las subcategorías`. Se toma el máximo (no la suma) porque interesa el camino más largo, no cuántas ramas hay. |

**Resultado esperado a mano:**

| Categoría | Cálculo | Profundidad |
|---|---|---|
| Especializada | caso base | 1 |
| Consultas | 1 + 1 (Especializada) | 2 |
| Esterilización y Limpieza dental | caso base | 1 |
| Cirugías | 1 + mayor(1, 1) | 2 |
| Vacunas | caso base | 1 |
| **Patitas** | 1 + mayor(2, 2, 1) | **3** |

---

### Resumen de las tres funciones

| Función | Caso base | Reducción | Combinación |
|---|---|---|---|
| `contarServicios` | Sin subcategorías: `servicios.length` | Cada subcategoría | Suma |
| `listarServicios` | Sin subcategorías: imprime y termina | Cada subcategoría con `nivel + 1` | Ninguna (solo imprime en orden) |
| `calcularProfundidad` | Sin subcategorías: 1 | Cada subcategoría | 1 + el máximo |

**Observación:** las tres siguen la misma forma: resolver lo de la categoría actual, llamarse por cada subcategoría y combinar. Lo único que cambia es qué se devuelve y cómo se combina.


## Reto 9, mini reto 7: traza de la pila de llamadas de `contarServicios(Cirugías)`

**Datos de la categoría Cirugías** (no cambian con la subcategoría Oftalmología, que está en otra rama):

- `servicios`: vacío (0 servicios propios)
- `subcategorias`: Esterilización (2 servicios, sin subcategorías) y Limpieza dental (1 servicio, sin subcategorías)

**Llamada inicial:** `contarServicios(Cirugías)`

### Paso a paso

| Paso | Qué ocurre | Pila de llamadas (el tope va primero) | `total` de Cirugías |
|---|---|---|---|
| 1 | Se llama a `contarServicios(Cirugías)`. Tiene 2 subcategorías, así que **no** es caso base. Arranca con `total = 0` (sus servicios propios) | `contarServicios(Cirugías)` | 0 |
| 2 | Primera subcategoría: se llama a `contarServicios(Esterilización)` | `contarServicios(Esterilización)` → `contarServicios(Cirugías)` | 0 (en espera) |
| 3 | Esterilización no tiene subcategorías: **caso base**, devuelve `2` (`servicios.length`) | `contarServicios(Esterilización)` → `contarServicios(Cirugías)` | 0 (en espera) |
| 4 | Esterilización termina y sale de la pila. Cirugías recibe el 2: `total = 0 + 2` | `contarServicios(Cirugías)` | 2 |
| 5 | Segunda subcategoría: se llama a `contarServicios(Limpieza dental)` | `contarServicios(Limpieza dental)` → `contarServicios(Cirugías)` | 2 (en espera) |
| 6 | Limpieza dental no tiene subcategorías: **caso base**, devuelve `1` | `contarServicios(Limpieza dental)` → `contarServicios(Cirugías)` | 2 (en espera) |
| 7 | Limpieza dental termina y sale de la pila. Cirugías recibe el 1: `total = 2 + 1` | `contarServicios(Cirugías)` | 3 |
| 8 | Cirugías no tiene más subcategorías: devuelve `3` y la pila queda vacía | (vacía) | 3 |

### Dibujo de la pila en los momentos clave

```
Paso 1          Paso 3 (caso base)     Paso 5          Paso 6 (caso base)     Paso 8
                ┌───────────────────┐                  ┌───────────────────┐
                │ Esterilización    │  ← tope          │ Limpieza dental   │  ← tope
┌───────────┐   ├───────────────────┤  ┌───────────┐   ├───────────────────┤  ┌───────┐
│ Cirugías  │   │ Cirugías (total 0)│  │ Limpieza  │   │ Cirugías (total 2)│  │vacía  │
└───────────┘   └───────────────────┘  │ dental    │   └───────────────────┘  └───────┘
                                       ├───────────┤
                                       │ Cirugías  │
                                       └───────────┘
 1 marco         2 marcos, devuelve 2   2 marcos      2 marcos, devuelve 1   devuelve 3
```

### Qué se observa

- **Resultado:** `contarServicios(Cirugías)` devuelve **3** (0 propios + 2 de Esterilización + 1 de Limpieza dental), igual que en la tabla calculada a mano.
- **Profundidad máxima de la pila: 2 marcos.** Es la profundidad de Cirugías (Cirugías → su subcategoría), no el número de categorías: Esterilización y Limpieza dental **nunca están juntas en la pila**; una sale antes de que entre la otra.
- **Cada llamada espera a la de arriba:** Cirugías se queda "en pausa" con su `total` guardado mientras se resuelve cada subcategoría, y retoma el cálculo cuando recibe el valor.
- **Los casos base son los que empiezan a devolver valores.** Sin ellos la pila crecería sin parar. Aquí aparecen en los pasos 3 y 6.
- **Total de llamadas:** 3 (una por categoría visitada), coherente con el costo O(n).



## Reto 10, mini reto 6: el error más común, aplicar el descuento en cada llamada recursiva

### El error

Al escribir `precioPaquete`, lo más tentador es meter el 10 % dentro de la función recursiva, en el `return`:

```javascript
// ❌ INCORRECTO: el descuento se aplica en cada llamada
function sumarServiciosMal(categoria) {
  let total = 0;

  for (const servicio of categoria.servicios) {
    total = total + servicio.precio;
  }

  for (const subcategoria of categoria.subcategorias) {
    total = total + sumarServiciosMal(subcategoria);
  }

  return total * 0.9;
}
```

La versión correcta separa la suma recursiva del descuento:

```javascript
// ✅ CORRECTO: la recursión solo suma, el descuento va una sola vez afuera
function sumarServicios(categoria) { /* igual, pero termina en: return total; */ }

function precioPaquete(categoria) {
  return sumarServicios(categoria) * 0.9;
}
```

### Qué resultado daría el error (paquete completo de Patitas)

Cada llamada devuelve su total ya rebajado, y la categoría padre lo suma y lo vuelve a rebajar.

| Llamada | Suma antes del descuento | Devuelve (× 0,9) |
|---|---|---|
| Oftalmología | 120.000 | 108.000 |
| Especializada | 110.000 + 130.000 + 108.000 = 348.000 | 313.200 |
| Consultas | 60.000 + 90.000 + 313.200 = 463.200 | 416.880 |
| Esterilización | 280.000 + 350.000 = 630.000 | 567.000 |
| Limpieza dental | 150.000 | 135.000 |
| Cirugías | 567.000 + 135.000 = 702.000 | 631.800 |
| Vacunas | 45.000 + 85.000 = 130.000 | 117.000 |
| **Patitas** | 416.880 + 631.800 + 117.000 = 1.165.680 | **1.049.112** |

### Comparación

| | Total |
|---|---|
| Suma sin descuento | 1.420.000 |
| Resultado **correcto** (10 % una vez) | **1.278.000** |
| Resultado con el **error** | **1.049.112** |
| Diferencia | 228.888 de menos |

- Descuento que debía recibir el cliente: 142.000 (10 %).
- Descuento que realmente se le haría: 370.888, es decir, **cerca de 26 %**.

### Por qué es incorrecto

1. **El descuento se multiplica por cada nivel.** Un servicio se rebaja una vez por cada categoría que lo contiene en su ruta (0,9 por categoría).

| Servicio | Categorías en su ruta | Factor aplicado | Descuento real |
|---|---|---|---|
| Rabia | Patitas, Vacunas (2) | 0,9² = 0,81 | 19 % |
| Gata | Patitas, Cirugías, Esterilización (3) | 0,9³ = 0,729 | 27,1 % |
| Examen de ojos | Patitas, Consultas, Especializada, Oftalmología (4) | 0,9⁴ = 0,6561 | 34,4 % |

2. **El precio dependería de dónde está el servicio**, no de lo que la clínica ofreció. Dos servicios con el mismo precio recibirían descuentos distintos según su profundidad en el catálogo, y la clínica perdería dinero en las ramas más profundas.
3. **El resultado cambiaría al reorganizar el catálogo.** Si se agrega o se quita un nivel, el total cambia aunque los servicios y sus precios sean los mismos.
4. **El descuento es una regla del paquete, no de cada categoría.** Se aplica una vez, al total final, y por eso no puede vivir dentro de la recursión.

Control rápido: `precioPaquete(catalogo)` debe dar `1278000`. Si da `1049112`, el descuento quedó dentro de la recursión.

### Regla para recordar

> Si una operación se aplica **una vez al resultado final**, no puede estar dentro de la función recursiva, porque la recursión la repetiría en cada llamada. La recursión solo combina; lo que va una sola vez se hace afuera.

## Reto 11 · Mini reto 3: versiones recursivas vs. iterativas

### Objetivo

Comprobar que cada método recursivo de `ListaEnlazada` da el mismo resultado que su equivalente iterativo, usando los historiales de Lola, Toby y Mía (8 atenciones en total).

### Qué se comparó

| Recursiva | Equivalente iterativa | Criterio de igualdad |
|---|---|---|
| `tamanioRecursivo()` | `obtenerTamanio()` | Mismo número |
| `costoTotalRecursivo()` | `recorrer` sumando `costo` | Mismo número (y igual al costo esperado del Reto 4) |
| `buscarRecursivo(condicion)` | `buscar(condicion)` | El mismo objeto (`===`) o ambos `null` |
| `imprimirAlReves()` | `aArreglo().reverse()` | Mismas líneas y mismo orden |

### Cómo se hizo

- Archivo: `src/pruebas/recursivas.js`, que se ejecuta con `node src/pruebas/recursivas.js`.
- Se cargaron las 8 atenciones en un `RegistroClinico` y se recorrió cada mascota con `registro.historiales.keys()`.
- Por cada mascota se hicieron 5 verificaciones ✅/❌: tamaño, costo, búsqueda que existe ("Vacunación anual"), búsqueda que no existe ("Cirugía") e imprimir al revés.
- Costos esperados a mano: Lola $275.000, Toby $265.000, Mía $280.000.
- `buscarRecursivo` y `buscar` se comparan con `===` porque ambos devuelven el **mismo objeto** guardado en el nodo (comparación por referencia, como en el Reto 7).
- Para comprobar `imprimirAlReves()` se capturaron las líneas que imprime y se compararon con `aArreglo().reverse()`. `aArreglo()` devuelve un arreglo nuevo, así que `reverse()` no altera la lista.

### Resultado

Las **15 verificaciones dieron ✅** (5 por mascota):

| Mascota | Tamaño | Costo total | Buscar "Vacunación anual" | Buscar "Cirugía" | Imprimir al revés |
|---|---|---|---|---|---|
| Lola | 3 = 3 ✅ | 275.000 ✅ | mismo objeto ✅ | `null` en ambas ✅ | ✅ |
| Toby | 3 = 3 ✅ | 265.000 ✅ | mismo objeto ✅ | `null` en ambas ✅ | ✅ |
| Mía | 2 = 2 ✅ | 280.000 ✅ | `null` en ambas ✅ | `null` en ambas ✅ | ✅ |

- Para Mía, "Vacunación anual" da `null` en las dos versiones: ambas dicen "no existe", así que también coinciden.

### Observación: salida extra al ejecutar

Antes de las verificaciones aparecieron los tres objetos de Lola y la línea `Costo total del historial: $275000`. **No vienen de la prueba**: son restos de ejercicios anteriores que se ejecutan al hacer `require` (probablemente en `RegistroClinico.js` o `ListaEnlazada.js`). No afectan los resultados; limpiarlos es opcional porque el enunciado no lo pide.

### Conclusión

Las versiones recursivas son **correctas**: dan el mismo resultado que las iterativas en todos los casos (lista con varios nodos, búsqueda que encuentra, búsqueda que no encuentra). La diferencia no está en el resultado sino en el costo:

| | Iterativa | Recursiva |
|---|---|---|
| Tiempo | O(n) | O(n) |
| Pila de llamadas | Una variable `actual`, no crece | Un marco por nodo: O(n) |

Se gana una idea más cercana a la definición ("un nodo seguido de una lista más pequeña") y se pierde memoria de pila.


## Reto 11 · Mini reto 5: complejidad de cada operación (iterativa vs. recursiva)

### Cómo leer la tabla

- **Tiempo:** cuántos pasos hace la operación según el número de nodos n.
- **Memoria:** memoria **extra** que necesita mientras corre, sin contar la lista (que ya existe). En la versión recursiva es el tamaño de la **pila de llamadas** (un marco por llamada abierta). En la iterativa suele ser una variable (`actual`, un contador).
- En el peor caso, `buscar` recorre toda la lista (la atención está al final o no existe).

### Tabla principal

| Operación | Iterativa: tiempo | Iterativa: memoria | Recursiva: tiempo | Recursiva: memoria |
|---|---|---|---|---|
| Tamaño | O(1) con `obtenerTamanio()` (lee `tamanio`); O(n) si se cuenta con `recorrer` | O(1) | O(n) con `tamanioRecursivo()` | **O(n)** (n + 1 marcos) |
| Costo total | O(n) (`recorrer` sumando `costo`) | O(1) (una variable `total`) | O(n) con `costoTotalRecursivo()` | **O(n)** |
| Buscar | O(n) en el peor caso (`buscar`) | O(1) | O(n) en el peor caso (`buscarRecursivo`) | **O(n)** en el peor caso |
| Imprimir al revés | O(n) (con `aArreglo()` y recorrido inverso, o con una `Pila`) | **O(n)** (arreglo o `Pila` explícita) | O(n) con `imprimirAlReves()` | **O(n)** (pila de llamadas) |

### Qué muestra la tabla

1. **El tiempo es igual en las dos versiones.** Ambas visitan cada nodo una sola vez. La recursión no hace la operación más rápida ni más lenta de forma importante.
2. **La diferencia está en la memoria.** En tamaño, costo total y buscar, la versión iterativa gasta O(1) y la recursiva O(n), porque cada nodo deja un marco abierto en la pila de llamadas.
3. **Imprimir al revés es el caso distinto.** La iterativa también necesita O(n) de memoria, porque la lista solo se recorre hacia adelante y hay que guardar los datos en un arreglo o una `Pila` para invertirlos. La recursiva usa la pila de llamadas para eso. Aquí no se pierde nada frente a la iterativa, y el código queda más corto.
4. **El O(n) de la pila no es igual al O(n) de un arreglo.** La pila de llamadas tiene un límite pequeño (en Node, unos pocos miles de marcos). Un arreglo o una `Pila` de nodos viven en el heap, que es mucho más grande. Con 100.000 atenciones (mini reto 4), `tamanioRecursivo()` se desbordó y el recorrido iterativo no.

### Resumen: qué se gana y qué se pierde

| | Se gana | Se pierde |
|---|---|---|
| **Recursiva** | Código corto y cercano a la definición ("un nodo seguido de una lista más pequeña"); invertir el orden sin estructuras auxiliares | Memoria de pila O(n); riesgo de `RangeError` con listas largas |
| **Iterativa** | Memoria O(1) en recorridos simples; sin límite práctico de longitud | Para invertir el orden hay que agregar un arreglo o una `Pila` |

### Conclusión

Con historiales cortos (decenas de atenciones) la recursión es segura y clara. Con listas largas o de tamaño desconocido conviene la versión iterativa. La excepción es el orden inverso, donde ambas necesitan memoria O(n), pero la pila de llamadas tiene un límite mucho menor que el del heap.

## Reto 11 · Mini reto 6: versión oficial de cada operación en el motor

### Criterios de decisión

1. **Seguridad:** que no falle con listas largas (mini reto 4: `tamanioRecursivo()` se desbordó con 100.000 nodos).
2. **Memoria:** preferir la que gasta menos (mini reto 5).
3. **Claridad:** si el costo es igual, preferir el código más corto y fácil de leer.

### Decisión

| Operación | Versión oficial | Se queda solo como comparación |
|---|---|---|
| Tamaño | **`obtenerTamanio()`** (iterativa, O(1) de tiempo y memoria) | `tamanioRecursivo()` |
| Costo total | **Iterativa**: `recorrer` sumando `costo` (O(n) tiempo, O(1) memoria) | `costoTotalRecursivo()` |
| Buscar | **`buscar(condicion)`** (iterativa, O(n) tiempo, O(1) memoria) | `buscarRecursivo(condicion)` |
| Imprimir al revés | **`imprimirAlReves()`** (recursiva, O(n) tiempo y O(n) pila) | Versión con `aArreglo().reverse()` |

### Justificación

**Tamaño: `obtenerTamanio()`.** La lista ya lleva un contador `tamanio`, así que responde al instante, sin recorrer nada. Ni la iterativa por recorrido ni la recursiva pueden competir con O(1). Además, `tamanioRecursivo()` es la que falló con 100.000 nodos.

**Costo total: iterativa.** El tiempo es igual (O(n)), pero la iterativa usa una sola variable y no tiene límite de longitud. La recursiva gasta O(n) de pila y puede desbordarse. No hay ninguna ventaja que compense ese riesgo.

**Buscar: iterativa.** Mismo razonamiento: igual tiempo, memoria O(1) frente a O(n), y sin riesgo de `RangeError`. Además, `buscar` es la que ya usan el reporte y la simulación, así que no hay que cambiar nada.

**Imprimir al revés: recursiva.** Es la única operación donde la versión iterativa tampoco es gratis: como la lista solo se recorre hacia adelante, hay que guardar los datos en un arreglo o una `Pila` y eso también cuesta O(n) de memoria. La recursiva resuelve lo mismo con menos código y sin estructuras auxiliares.

**Límite conocido de esta decisión:** la pila de llamadas aguanta unos pocos miles de marcos (en mi equipo, aproximadamente ___ nodos; completa con el número que mediste en el mini reto 4). Un historial de una mascota tiene decenas de atenciones, muy lejos de ese límite, así que en este caso es seguro. Si algún día un historial llegara a miles de atenciones, `imprimirAlReves()` debería cambiarse a la versión con arreglo.

### Regla general que me llevo

- Si la operación se puede hacer con **un solo recorrido y una variable**, la iterativa es la oficial: misma velocidad, menos memoria, sin riesgo.
- Si la operación necesita **volver por donde ya pasó** (como el orden inverso), la recursiva es razonable cuando la lista es corta y se conoce su límite.
- Las versiones recursivas que no quedan como oficiales **no se borran**: se conservan en la clase y en `src/pruebas/recursivas.js` como comparación, ya que las pruebas del mini reto 3 demuestran que dan el mismo resultado.


# Cierre de la bitácora: resumen de lo construido y estructura elegida para cada problema

## 1. Qué construí en cada reto

| Reto | Qué construí | Estructura o idea principal |
|---|---|---|
| 1 | `Nodo` y tres nodos enlazados a mano con las atenciones de Lola; recorridos con `while`; Git y GitHub | Nodo |
| 2 | `ListaEnlazada` con `agregarAlFinal`, `agregarAlInicio`, `recorrer`, `aArreglo`, `estaVacia` y `obtenerTamanio`; pruebas de seis casos | Lista enlazada con `cabeza`, `cola` y `tamanio` |
| 3 | `buscar`, `insertarDespuesDe` y `eliminar`, con los casos borde (cabeza, medio, cola, un solo nodo, lista vacía) | Lista enlazada (puntero `anterior`) |
| 4 | `RegistroClinico` (una lista por mascota), `reporte.js`, búsqueda de la última vacunación, comparación con el arreglo y primer `README.md` | `Map` + listas enlazadas |
| 5 | `Cola` con `frente` y `final`, pruebas y medición con 100.000 turnos frente a un arreglo | Cola (FIFO) |
| 6 | `Recepcion` con dos colas, cálculo manual de la mañana del sábado y `simulacion.js` con reloj en minutos, reporte y promedios | Dos colas con prioridad |
| 7 | `Pila` y `Editor` con deshacer y rehacer, y la secuencia de prueba paso a paso | Pila (LIFO), dos pilas |
| 8 | Integración de `Recepcion`, `Editor`, `RegistroClinico` y listas en la simulación; error de Kira corregido con deshacer; validación de sala vacía; tabla de estructuras y README v0.2 | Todas las anteriores juntas |
| 9 | `catalogo.js` con `contarServicios`, `listarCatalogo` y `profundidad`; diseño con caso base, reducción y combinación; traza de la pila de llamadas | Recursión sobre una estructura anidada |
| 10 | `buscarServicio`, `rutaDeServicio`, `sumarServicios`, `precioPaquete` y `serviciosEnRango`; pruebas; error del descuento documentado | Recursión que se detiene y recursión que recorre todo |
| 11 | Versiones recursivas de la lista (`tamanioRecursivo`, `costoTotalRecursivo`, `buscarRecursivo` e `imprimirAlReves`), comparación con las iterativas y decisión de la versión oficial | La lista como estructura recursiva |
| 12 | `demo.js`, carpetas `estructuras/` y `dominio/`, `src/pruebas/todo.js`, README como documentación y tabla final de complejidades | Integración y documentación de la v1.0 |

### Reto 12 mini reto por mini reto

1. **`demo.js`:** una demostración con cinco secciones numeradas (catálogo, simulación de la mañana, deshacer y rehacer, historiales finales, búsqueda con ruta y precio de paquete), que se ejecuta con `node demo.js`.
2. **Carpetas:** moví `Nodo`, `ListaEnlazada`, `Cola` y `Pila` a `src/estructuras/`, y `RegistroClinico`, `Recepcion`, `Editor` y `catalogo` a `src/dominio/`, y corregí los `require`. Las estructuras no saben nada de la clínica; el dominio las usa.
3. **`todo.js`:** pruebas finales con un caso normal y al menos un caso borde por estructura, con salida `OK` o `FALLA`. Todas dieron `OK`.
4. **README:** lo convertí en la documentación del producto: descripción, estructuras y su uso, cómo ejecutar la demostración y las pruebas.
5. **Tabla de complejidades:** una fila por operación de cada estructura, con su complejidad y el motivo.
6. **Este cierre.**

## 2. Qué estructura elegí para cada problema y por qué

| Problema de la clínica | Estructura elegida | Por qué |
|---|---|---|
| Guardar las atenciones de una mascota en orden | `ListaEnlazada` | El historial crece al final y casi siempre se recorre completo. Con `cola`, agregar al final es O(1) |
| Tener un historial por mascota sin mezclarlos | `Map` con una lista por mascota | El nombre de la mascota lleva directo a su propia lista (O(1) en la práctica) |
| Atender por orden de llegada | `Cola` | Quien llega primero sale primero. Con `frente` y `final`, encolar y desencolar son O(1); con un arreglo, `shift()` es O(n) |
| Urgencias antes que consultas generales | Dos `Cola` (`Recepcion`) | Cada cola ya respeta el orden de llegada de su tipo, así que no hay que ordenar nada: la prioridad sale de mirar primero `urgencias` |
| Corregir lo último que se hizo | `Pila` | Lo último que se hizo es lo primero que hay que deshacer (LIFO) |
| Deshacer y rehacer | Dos `Pila` (`Editor`) | La acción viaja de `pilaDeshacer` a `pilaRehacer` sin modificarse, y una acción nueva vacía `pilaRehacer` |
| Un catálogo con categorías dentro de categorías | Recursión sobre el objeto anidado | Cada subcategoría tiene la misma forma que su categoría, así que una función que se llama a sí misma sirve para cualquier cantidad de niveles |
| Encontrar un servicio y saber dónde está | `buscarServicio` y `rutaDeServicio` recursivas | Se detienen al encontrar (el `return` sube por la pila) y la ruta se arma de adentro hacia afuera |
| Calcular un paquete con descuento | `sumarServicios` recursiva + descuento afuera | El 10 % se aplica una sola vez al total; dentro de la recursión se aplicaría una vez por cada nivel |
| Mostrar el historial del más reciente al más antiguo | `imprimirAlReves` recursiva | La pila de llamadas hace de pila LIFO; una versión iterativa también necesitaría memoria O(n) |
| Tamaño, costo total y búsqueda en un historial | Versiones iterativas | Mismo tiempo, pero memoria O(1); las recursivas gastan pila y se desbordan con listas muy largas |

## 3. Qué aprendí

- **Elegir la estructura según lo que se necesita:** cola cuando importa quién llegó primero, pila cuando importa lo último que pasó, lista cuando importa la secuencia completa.
- **El orden al cambiar referencias importa:** en las listas, colas y pilas un enlace mal movido pierde nodos.
- **Los casos borde se prueban aparte:** estructura vacía, un solo elemento, cabeza y cola.
- **La recursión se diseña antes de programar:** caso base, reducción y combinación.
- **Tiempo y memoria no son lo mismo:** dos versiones pueden tener el mismo O(n) de tiempo y gastar memoria distinta. Un desbordamiento de la pila es un problema de recurso, no de lógica.
- **Separar lo que se hace una vez de lo recursivo** evita errores como aplicar el descuento en cada llamada.
- **Organizar el código en carpetas** (`estructuras/` y `dominio/`) y probarlo todo con un solo comando facilita que otra persona continúe el proyecto.