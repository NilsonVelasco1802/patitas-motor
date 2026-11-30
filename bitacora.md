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