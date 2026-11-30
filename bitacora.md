# Bitácora: Lista enlazada de Lola

## 1. Diagrama de nodos y enlaces

Se creó una lista enlazada simple para almacenar las atenciones veterinarias de Lola. Cada nodo contiene los datos de una atención y una referencia al siguiente nodo.

```text
cabez
  |
  v
+-------------------------+
| Nodo 1                 |
| Fecha: 02/02            |
| Motivo: Vacunación     |
| Costo: 85000            |
| siguiente              |
+-------------------------+
          |
          v
+-------------------------+
| Nodo 2                 |
| Fecha: 15/03            |
| Motivo: Control de peso|
| Costo: 40000            |
| siguiente              |
+-------------------------+
          |
          v
+-------------------------+
| Nodo 3                 |
| Fecha: 20/05            |
| Motivo: Limpieza dental|
| Costo: 150000           |
| siguiente: null         |
+-------------------------+
```

El recorrido comienza desde la referencia `cabez` y avanza mediante la propiedad `siguiente` hasta encontrar un nodo cuyo enlace sea `null`.

## 2. Pérdida intencional de un enlace

Para observar qué sucede cuando se pierde un enlace, se ejecutó la siguiente instrucción:

```javascript
nodo1.siguiente = null;
```

Esta instrucción elimina la conexión entre el primer nodo y el segundo.

El diagrama queda de la siguiente manera:

```text
cabez
  |
  v
+-------------------------+
| Nodo 1                 |
| Fecha: 02/02            |
| Motivo: Vacunación     |
| Costo: 85000            |
| siguiente: null         |
+-------------------------+

          X

+-------------------------+
| Nodo 2                 |
| Fecha: 15/03            |
| Costo: 40000            |
+-------------------------+
          |
          v
+-------------------------+
| Nodo 3                 |
| Fecha: 20/05            |
| Costo: 150000           |
| siguiente: null         |
+-------------------------+
```

## 3. Resultado del recorrido

Al recorrer nuevamente la lista desde `cabez`, solamente se muestra la primera atención veterinaria.

Esto sucede porque el enlace `siguiente` del primer nodo ahora contiene `null`. El ciclo `while` termina cuando encuentra ese valor y no puede continuar hacia los siguientes nodos.

Los nodos 2 y 3 todavía existen en memoria, pero ya no son accesibles mediante el recorrido que comienza en `cabez`.

## 4. Conclusión

Una lista simplemente enlazada depende de sus referencias para conectar los nodos. Si se pierde un enlace, se interrumpe el recorrido y los nodos que estaban después de esa conexión quedan inaccesibles desde el inicio de la lista.

Esta prueba demuestra la importancia de mantener correctamente los enlaces entre los nodos para conservar el acceso a toda la información almacenada.



## Reto mini 1 – Micro reto 1: referencias que cambian

La lista ahora tiene **dos referencias**:

- `cabeza`: apunta al primer nodo.
- `cola`: apunta al último nodo.

Cada nodo se dibuja así: `[dato | siguiente]`

---

## Agregar al FINAL

### 1. Lista vacía

```
Antes:    cabeza → null     cola → null

Después:  cabeza → [A | null] ← cola
```

Cambian dos referencias:

- `cabeza = nuevo`
- `cola = nuevo`

### 2. Lista con un nodo

```
Antes:    cabeza → [A | null] ← cola

Después:  cabeza → [A | •]→[B | null] ← cola
```

Cambian:

- `cola.siguiente = nuevo`
- `cola = nuevo`

La `cabeza` no cambia.

### 3. Lista con varios nodos

```
Antes:    cabeza → [A]→[B]→[C | null] ← cola

Después:  cabeza → [A]→[B]→[C]→[D | null] ← cola
```

Cambian lo mismo que en el caso 2:

- `cola.siguiente = nuevo`
- `cola = nuevo`

No hay que recorrer la lista, por eso es **tiempo constante**.

---

## Agregar al INICIO

### 4. Lista vacía

```
Antes:    cabeza → null     cola → null

Después:  cabeza → [A | null] ← cola
```

Igual que agregar al final en una lista vacía:

- `cabeza = nuevo`
- `cola = nuevo`

### 5. Lista con un nodo

```
Antes:    cabeza → [B | null] ← cola

Después:  cabeza → [A | •]→[B | null] ← cola
```

Cambian:

- `nuevo.siguiente = cabeza`
- `cabeza = nuevo`

La `cola` no cambia.

### 6. Lista con varios nodos

```
Antes:    cabeza → [B]→[C]→[D | null] ← cola

Después:  cabeza → [A]→[B]→[C]→[D | null] ← cola
```

Cambian lo mismo que en el caso 5:

- `nuevo.siguiente = cabeza`
- `cabeza = nuevo`

---

## Resumen

| Caso | Lista vacía | Un nodo o más |
|---|---|---|
| **Al final** | `cabeza` y `cola` = nuevo | `cola.siguiente = nuevo` y luego `cola = nuevo` |
| **Al inicio** | `cabeza` y `cola` = nuevo | `nuevo.siguiente = cabeza` y luego `cabeza = nuevo` |

## Ideas clave

1. **La lista vacía es un caso especial**: no existe `cola.siguiente`, así que `cabeza` y `cola` se asignan directamente al nuevo nodo.
2. **El orden importa al agregar al inicio**: primero `nuevo.siguiente = cabeza` y después se mueve `cabeza`. Si se hace al revés, se pierde el resto de la lista.
3. Agregar al inicio o al final **no recorre nada**, por eso ambas operaciones son de tiempo constante.

# patitas-motor Reto 3: resultados de las pruebas de casos borde

## Mini reto 4: revisión de los seis casos ejecutados 🐾

## Resultado general

Los seis casos salieron en ✅. Eso confirma que `eliminar` e `insertarDespuesDe` cuidan bien `cabeza`, `cola` y `tamanio`.

## Lo que demuestran tus resultados

- **Lista vacía y nodo que no existe:** `eliminar` devuelve `null` y no cambia nada, sin errores.
- **Único nodo:** `cabeza`, `cola` y `tamanio` vuelven al estado de lista vacía.
- **Cabeza:** `cabeza` avanza a `B` y `cola` queda igual.
- **Cola:** `cola` retrocede a `B`, y el `agregarAlFinal` posterior dio `A,B,D`. Esa es la prueba de que el historial no quedó "cortado".
- **Insertar después de la cola:** la cola pasa a ser `D` y sigue apuntando a `null`.

## Una observación

La línea "Verifica después de cada prueba que `cabeza`, `cola` y `tamanio` son correctos." parece una instrucción del reto que quedó pegada arriba de tu salida. Ya la cubren las verificaciones de cada caso: todos revisan `cabeza`, `cola` y `tamanio`. Si alguna prueba no revisara los tres, sería buena idea agregarlo. Por ejemplo, los casos 3 y 4 no verifican `cabeza === null` porque no aplica, pero sí revisan `cabeza` con su valor esperado, así que están bien.

## Cómo seguimos

- Si el reto tiene un **mini reto 5**, pégalo.
- Si ya terminaste todos los mini retos, dime **"finalicé el reto"** y te entrego el resumen del Reto 3 con contexto para la siguiente clase. 🚀


## Complejidad de cada operación

n = cantidad de nodos de la lista.

| Operación | Complejidad | Por qué |
|---|---|---|
| `agregarAlFinal(dato)` | O(1) | `cola` apunta al último nodo, no hay que recorrer |
| `agregarAlInicio(dato)` | O(1) | `cabeza` apunta al primer nodo, solo cambian referencias |
| `recorrer(callback)` | O(n) | visita todos los nodos |
| `aArreglo()` | O(n) | usa `recorrer` |
| `estaVacia()` | O(1) | compara `cabeza` con `null` |
| `obtenerTamanio()` | O(1) | devuelve `tamanio`, que ya está guardado |
| `buscar(condicion)` | O(n) | en el peor caso revisa todos los nodos |
| `insertarDespuesDe(condicion, dato)` | O(n) | encontrar el nodo es O(n); la inserción en sí es O(1) |
| `eliminar(condicion)` | O(n) | hay que recorrer hasta encontrar el nodo y su anterior |

Casos especiales de `eliminar`:
- Eliminar la **cabeza**: O(1), porque el nodo es el primero y no hay que recorrer.
- Eliminar un nodo del **medio**: O(n) en el peor caso.
- Eliminar la **cola**: siempre O(n).

## ¿Por qué eliminar la cola requiere recorrer la lista?

Para eliminar la cola, el penúltimo nodo debe pasar a ser el último:
su `siguiente` tiene que quedar en `null` y `cola` tiene que apuntar a él.

El problema es que en una lista simplemente enlazada cada nodo solo
conoce al nodo **siguiente**, no al anterior. La referencia `cola`
me lleva directo al último nodo, pero desde ahí no puedo "retroceder"
al penúltimo.

La única forma de llegar al penúltimo es empezar en `cabeza` y avanzar
nodo por nodo hasta el que tenga `siguiente === cola`. Eso recorre
n - 1 nodos, por eso es O(n).

Tener la referencia `cola` ayuda a agregar al final en O(1), pero no
ayuda a eliminar el último nodo.

Ejemplo con A → B → C → null:
1. Empiezo en A (anterior = null).
2. Avanzo a B (anterior = A).
3. Llego a C, que es la cola (anterior = B).
4. Hago B.siguiente = null y cola = B.

## Comparación: ListaEnlazada vs arreglo

| Operación | ListaEnlazada | Arreglo | Explicación |
|---|---|---|---|
| Agregar al final | O(1) | O(1) | La lista usa `cola` para llegar directo al último nodo. El arreglo usa `push`, que agrega al final sin mover nada. |
| Agregar al inicio | O(1) | O(n) | La lista solo cambia `cabeza`. El arreglo (`unshift`) debe correr todos los elementos una posición a la derecha. |
| Acceder a la atención número k | O(n) | O(1) | La lista no tiene índices: hay que avanzar desde `cabeza` k pasos. El arreglo va directo a la posición `k`. |
| Buscar | O(n) | O(n) | En ambas hay que revisar elemento por elemento hasta encontrar el que cumple. |
| Eliminar la primera | O(1) | O(n) | La lista solo hace `cabeza = cabeza.siguiente`. El arreglo (`shift`) debe correr todos los elementos una posición a la izquierda. |

### Conclusión

- **La lista gana** cuando se inserta o elimina al inicio, porque solo se cambian referencias y no se mueve nada.
- **El arreglo gana** cuando se accede por posición, porque calcula directo dónde está el elemento.
- **Buscar** cuesta lo mismo en las dos.
- Para el historial de Patitas, donde sobre todo se agregan atenciones nuevas y se recorre el historial, ambas sirven. La lista se destaca si hay muchas inserciones al inicio, como al digitalizar las atenciones antiguas.

## Día 2 · Reto 1 · Mini reto 1: estado de la cola con `frente` y `final`

Una cola tiene dos referencias: `frente` (el siguiente en salir) y `final` (el último que llegó). Una cola vacía empieza con ambas en `null`.

### Estado inicial (cola vacía)

```
frente → null
final  → null
tamaño = 0
```

### 1. Encolar a Lola (caso especial: cola vacía)

```
frente → [Lola | •]→ null
final  ↗
tamaño = 1
```

Con un solo nodo, `frente` y `final` apuntan al mismo nodo.

### 2. Encolar a Toby

```
frente → [Lola | •]→ [Toby | •]→ null
                      final ↗
tamaño = 2
```

Primero `final.siguiente = nuevo` y luego `final` se mueve al nuevo nodo.

### 3. Encolar a Mía

```
frente → [Lola | •]→ [Toby | •]→ [Mía | •]→ null
                                   final ↗
tamaño = 3
```

### 4. Desencolar una vez (sale Lola)

```
         [Lola | •]  ← sale, se devuelve su dato
                ↓
frente → [Toby | •]→ [Mía | •]→ null
                       final ↗
tamaño = 2
```

`frente` avanza a `frente.siguiente` (Toby). `final` no cambia, sigue en Mía.

### Estado final

```
frente → [Toby | •]→ [Mía | •]→ null
                       final ↗
tamaño = 2
```

### Explicación

- **FIFO:** Lola entró primero y por eso salió primero.
- Encolar solo toca `final` y desencolar solo toca `frente`, por eso ambas operaciones son **O(1)**: no hay que recorrer nada.


## Día 2 · Reto 1 · Mini reto 5: Cola vs arreglo (100.000 turnos)

| Operación | Cola (nodos) | Arreglo (push/shift) |
|---|---|---|
| Encolar 100.000 | __ ms | __ ms |
| Desencolar 100.000 | __ ms | __ ms |

**Análisis**
- Encolar cuesta parecido en ambos: `push` y `encolar` son O(1). El arreglo puede salir un poco más rápido porque no crea un nodo por cada turno.
- Desencolar es donde cambia todo: `shift()` mueve todos los elementos una posición, así que cada llamada es O(n) y sacar los 100.000 turnos cuesta cerca de O(n²) en total. `desencolar()` solo mueve `frente`, es O(1), y sacar todos cuesta O(n).
- Conclusión: para una cola, los nodos con `frente` y `final` escalan mucho mejor que un arreglo con `shift()`. Es lo que decía el líder técnico: "cada `shift()` mueve todos los elementos. Tú ya tienes nodos".


## Mini reto 6: complejidad de la Cola vs un arreglo

### Tabla de complejidades

| Operación | `Cola` (nodos) | Arreglo (`push` / `shift`) |
|---|---|---|
| Encolar (agregar al final) | O(1) | O(1) (`push`) |
| Desencolar (sacar al frente) | O(1) | O(n) (`shift`) |
| Ver el frente sin sacarlo | O(1) | O(1) (`arreglo[0]`) |
| Saber si está vacía | O(1) | O(1) (`arreglo.length === 0`) |
| Saber cuántos hay | O(1) | O(1) (`arreglo.length`) |
| Sacar los n turnos (uno por uno) | O(n) en total | O(n²) en total |

### Explicación de la diferencia

**Encolar.** En la `Cola`, `final` ya apunta al último nodo, así que basta con hacer `final.siguiente = nuevo` y mover `final`. En el arreglo, `push` agrega al final sin tocar los demás elementos. Ambas son O(1).

**Desencolar.** Aquí está la diferencia:

- En la `Cola`, el turno que sale es el del `frente`. Solo hay que mover `frente` a `frente.siguiente`. No se toca ningún otro nodo, por eso es O(1).
- En el arreglo, `shift()` saca el primer elemento y luego tiene que mover todos los demás una posición hacia adelante para que el índice 0 vuelva a estar ocupado. Si hay n turnos, mueve n - 1 elementos, por eso es O(n).

**Sacar todos los turnos.** Si se desencolan los n turnos, la `Cola` hace n operaciones de costo constante, es decir O(n). El arreglo hace n llamadas a `shift()`, cada una de costo O(n), es decir cerca de O(n²). Con 100.000 turnos, esa diferencia fue la que se vio en las mediciones del mini reto 5.

**Ver el frente, estar vacía y tamaño.** En ambas implementaciones son O(1) porque no hay que recorrer nada: la `Cola` consulta `frente` y su contador, y el arreglo consulta la posición 0 y `length`.

### Conclusión

Una cola solo necesita trabajar en dos extremos: entrar por el final y salir por el frente. Los nodos con `frente` y `final` hacen ambas cosas en tiempo constante, mientras que el arreglo paga el costo de mover elementos cada vez que se saca el primero. Por eso, para la sala de espera de Patitas, la `Cola` con nodos es la mejor opción.

# Reto 6, mini reto 2: orden de atención calculado a mano 🐾

## Datos de la mañana del sábado

| Hora | Mascota | Tipo | Motivo |
|---|---|---|---|
| 8:00 | Toby | General | Control de vacunas |
| 8:05 | Max | General | Revisión de piel |
| 8:10 | Luna | Urgencia | Intoxicación |
| 8:20 | Simón | General | Corte de uñas |
| 8:25 | Kira | Urgencia | Herida en pata |
| 8:40 | Nala | General | Desparasitación |
| 9:00 | Rocky | Urgencia | Dificultad para respirar |

## Reglas que uso

- Hay un solo consultorio y cada atención dura **20 minutos**.
- Cada vez que el consultorio queda libre, atiendo a quien **ya llegó** (`horaLlegada <= hora actual`). Si alguien llega justo a esa hora, cuenta como que ya llegó.
- Entre los que ya llegaron: primero las urgencias; dentro de cada tipo, orden de llegada.
- Una atención que ya empezó no se interrumpe.

## Paso a paso

| Hora libre | Ya llegaron y esperan | Urgencias | Generales | Se atiende | Termina |
|---|---|---|---|---|---|
| 8:00 | Toby | (vacía) | Toby | **Toby** | 8:20 |
| 8:20 | Max, Luna, Simón | Luna | Max, Simón | **Luna** | 8:40 |
| 8:40 | Max, Simón, Kira, Nala | Kira | Max, Simón, Nala | **Kira** | 9:00 |
| 9:00 | Max, Simón, Nala, Rocky | Rocky | Max, Simón, Nala | **Rocky** | 9:20 |
| 9:20 | Max, Simón, Nala | (vacía) | Max, Simón, Nala | **Max** | 9:40 |
| 9:40 | Simón, Nala | (vacía) | Simón, Nala | **Simón** | 10:00 |
| 10:00 | Nala | (vacía) | Nala | **Nala** | 10:20 |

Las columnas "Urgencias" y "Generales" muestran el estado de las dos colas justo antes de llamar al siguiente.

## Resultado: orden real y hora de inicio

| Orden | Mascota | Tipo | Llegó | Inicia | Espera (min) |
|---|---|---|---|---|---|
| 1 | Toby | General | 8:00 | 8:00 | 0 |
| 2 | Luna | Urgencia | 8:10 | 8:20 | 10 |
| 3 | Kira | Urgencia | 8:25 | 8:40 | 15 |
| 4 | Rocky | Urgencia | 9:00 | 9:00 | 0 |
| 5 | Max | General | 8:05 | 9:20 | 75 |
| 6 | Simón | General | 8:20 | 9:40 | 80 |
| 7 | Nala | General | 8:40 | 10:00 | 80 |

La espera se calcula como `hora de inicio − hora de llegada`.

- Suma total: 0 + 10 + 15 + 0 + 75 + 80 + 80 = **260 min**
- Promedio: 260 / 7 ≈ **37,1 min**

## Puntos a tener en cuenta

- **Toby se atiende primero** aunque no es urgencia, porque a las 8:00 era el único que había llegado. La prioridad solo decide entre quienes ya están esperando.
- **Rocky (9:00) es el caso delicado:** llega justo cuando el consultorio queda libre. Como `9:00 <= 9:00`, ya cuenta como llegado y pasa delante de Max, Simón y Nala. La simulación debe usar `<=` y no `<`.
- **Max espera 75 minutos** aunque llegó a las 8:05, porque las urgencias van pasando delante de él. Es una consecuencia de la política de la directora médica.

# mini reto 6: verificación de la simulación 🐾

## Comparación entre el cálculo manual y el programa

Se ejecutó `node src/simulacion.js` y se comparó fila por fila con el cálculo a mano del mini reto 2.

| Orden | Mascota | Inicio (manual) | Inicio (programa) | Espera (manual) | Espera (programa) | ¿Coincide? |
|---|---|---|---|---|---|---|
| 1 | Toby | 8:00 | 8:00 | 0 | 0 | ✅ |
| 2 | Luna | 8:20 | 8:20 | 10 | 10 | ✅ |
| 3 | Kira | 8:40 | 8:40 | 15 | 15 | ✅ |
| 4 | Rocky | 9:00 | 9:00 | 0 | 0 | ✅ |
| 5 | Max | 9:20 | 9:20 | 75 | 75 | ✅ |
| 6 | Simón | 9:40 | 9:40 | 80 | 80 | ✅ |
| 7 | Nala | 10:00 | 10:00 | 80 | 80 | ✅ |

| Promedio de espera | Manual | Programa | ¿Coincide? |
|---|---|---|---|
| Urgencias | 25 / 3 ≈ 8,3 min | 8.3 min | ✅ |
| Generales | 235 / 4 = 58,75 min | 58.8 min | ✅ |

La diferencia entre 58,75 y 58.8 no es un error: `toFixed(1)` solo redondea al imprimir.

## Resultado de la verificación

El orden de atención, las horas de inicio, las esperas y los promedios del programa **coinciden con el cálculo manual**. No se encontraron errores, por lo tanto no hay síntoma, hipótesis ni corrección que documentar.

## Puntos confirmados

- **Caso delicado:** Rocky llega a las 9:00, justo cuando el consultorio queda libre, y se atiende antes que Max, Simón y Nala. Esto confirma que la comparación `<=` funciona como se decidió en el cálculo manual.
- **Control de la suma:** 25 min (urgencias) + 235 min (generales) = 260 min, igual que el total del mini reto 2.
- **Efecto de la política:** las urgencias esperan en promedio unos 8 minutos y las consultas generales casi 59. La prioridad de las urgencias se paga con la espera de las generales.

## Nota de limpieza

La salida mostraba dos listados seguidos ("Orden de atención del sábado" y "Reporte de la mañana del sábado"). El primero venía del bloque `// Resultado` del mini reto 3, que debía reemplazarse en el mini reto 4. Se puede borrar para dejar una sola salida; no afecta los 
resultados.


## Reto 7 - Mini reto 3: las acciones como objetos

### Idea

Para poder deshacer y rehacer, cada acción que hace el `Editor` se guarda en la pila de deshacer como un **objeto que describe qué se hizo y cómo revertirlo**. Al deshacer, esa misma acción pasa a la pila de rehacer; al rehacer, vuelve a la de deshacer.

### Estructura de una acción

```javascript
{ tipo: "eliminar", mascota: "Lola", atencion: <la atención>, anterior: <la atención previa o null> }
```

| Campo | Qué guarda | Para qué sirve |
|---|---|---|
| `tipo` | `"agregar"` o `"eliminar"` | Dice qué se hizo y decide cómo se revierte |
| `mascota` | El nombre de la mascota | Dice en qué historial se hizo |
| `atencion` | La misma atención (referencia, no una copia) | Es lo que se quita o se devuelve |
| `anterior` | La atención que estaba justo antes, o `null` si era la primera | Permite devolver una atención eliminada a su lugar |

### Cómo se revierte y se rehace cada tipo

| `tipo` | Deshacer | Rehacer |
|---|---|---|
| `"agregar"` | Quitar esa atención del historial (`eliminar` con `a === atencion`) | Volver a registrarla (queda al final, como la primera vez) |
| `"eliminar"` | Devolverla a su posición: `agregarAlInicio` si `anterior` es `null`, o `insertarDespuesDe` si no | Quitarla otra vez |

### Por qué existe `anterior`

Si al deshacer un `eliminar` se usara solo `agregarAlFinal`, la atención volvería, pero en otra posición y el historial quedaría en distinto orden. Por eso, antes de eliminar, se guarda la atención que estaba justo antes. Así deshacer deja el historial exactamente como estaba.

### El paso entre pilas

- **Acción nueva** (`agregar` o `eliminar`): se apila en `pilaDeshacer` y `pilaRehacer` se vacía.
- **Deshacer:** la acción sale de `pilaDeshacer`, se revierte y se apila en `pilaRehacer`.
- **Rehacer:** la acción sale de `pilaRehacer`, se vuelve a aplicar y se apila en `pilaDeshacer`.
- La acción viaja de una pila a otra sin modificarse.

### Traza de ejemplo

Se parte de Lola con `Vacunación → Control de peso`. En las pilas, el tope se escribe primero.

| Paso | Historial de Lola | `pilaDeshacer` | `pilaRehacer` |
|---|---|---|---|
| Estado inicial | Vacunación → Control | vacía | vacía |
| `agregar` Limpieza | Vacunación → Control → Limpieza | agregar Limpieza | vacía |
| `eliminar` Control | Vacunación → Limpieza | eliminar Control (`anterior`: Vacunación), agregar Limpieza | vacía |
| `deshacer()` | Vacunación → Control → Limpieza | agregar Limpieza | eliminar Control |
| `deshacer()` | Vacunación → Control | vacía | agregar Limpieza, eliminar Control |
| `rehacer()` | Vacunación → Control → Limpieza | agregar Limpieza | eliminar Control |
| `agregar` Extra | Vacunación → Control → Limpieza → Extra | agregar Extra, agregar Limpieza | **vacía** |

En el último paso, la acción nueva vació `pilaRehacer`: "eliminar Control" ya no se puede rehacer. Es la regla de cualquier editor.

### Por qué una pila (LIFO)

Siempre se quiere deshacer la **última** acción hecha, y la pila entrega justo esa: lo último que entra es lo primero que sale. Lo mismo pasa con `pilaRehacer`: se rehace primero lo último que se deshizo.

### Complejidades

| Operación | Costo | Motivo |
|---|---|---|
| Apilar o desapilar una acción | O(1) | Solo se toca el tope |
| Vaciar `pilaRehacer` (`new Pila()`) | O(1) | Se reemplaza la pila; los nodos viejos se descartan |
| `agregar` | O(1) | `agregarAlFinal` es O(1) |
| `eliminar`, `deshacer`, `rehacer` | O(n) | Pueden recorrer el historial para buscar la atención |

## Reto 7 - Mini reto 5: prueba de la secuencia con las dos pilas

### Qué se probó

Se ejecutó la secuencia pedida sobre un `Editor` nuevo, usando la mascota Lola y tres atenciones A, B y C:

`agregar A, agregar B, eliminar A, deshacer, deshacer, rehacer, agregar C, rehacer`

La prueba está en `src/pruebas/editor.js` y se ejecuta con `node src/pruebas/editor.js`. Después de cada paso imprime el historial de Lola y el contenido de las dos pilas, y verifica con ✅/❌ que coincida con lo esperado. Como `Pila` no tiene un método para listar su contenido, la prueba recorre los nodos desde `tope` con un `while`.

### Estado después de cada paso

En las pilas, el tope se escribe primero.

| Paso | Historial de Lola | `pilaDeshacer` | `pilaRehacer` |
|---|---|---|---|
| Inicio | vacío | vacía | vacía |
| 1. `agregar` A | A | agregar A | vacía |
| 2. `agregar` B | A → B | agregar B, agregar A | vacía |
| 3. `eliminar` A | B | eliminar A, agregar B, agregar A | vacía |
| 4. `deshacer` | A → B | agregar B, agregar A | eliminar A |
| 5. `deshacer` | A | agregar A | agregar B, eliminar A |
| 6. `rehacer` | A → B | agregar B, agregar A | eliminar A |
| 7. `agregar` C | A → B → C | agregar C, agregar B, agregar A | **vacía** |
| 8. `rehacer` | A → B → C | agregar C, agregar B, agregar A | vacía |

### Lo que se observa

- **Paso 3:** al eliminar A, se guarda `anterior: null` porque A era la primera atención.
- **Paso 4:** deshacer sacó "eliminar A" de `pilaDeshacer` y la pasó a `pilaRehacer`. Como `anterior` era `null`, A volvió con `agregarAlInicio` y el historial quedó otra vez `A → B`, en el mismo orden.
- **Paso 5:** el segundo deshacer sacó "agregar B", quitó B del historial y la acción pasó a `pilaRehacer`. Quedó encima de "eliminar A" porque es la última que entró.
- **Paso 6:** rehacer tomó "agregar B", la acción que estaba en el tope de `pilaRehacer` (LIFO: lo último que se deshizo es lo primero que se rehace). B volvió a registrarse y la acción regresó a `pilaDeshacer`.
- **Paso 7:** `agregar` C es una acción nueva, así que `pilaRehacer` se vació. La acción "eliminar A" se perdió: ya no se puede rehacer.
- **Paso 8:** `rehacer()` devolvió `false` porque `pilaRehacer` estaba vacía, y nada cambió. El historial final es `A → B → C`: A **no** quedó eliminada, porque su eliminación se descartó en el paso 7.

### Conclusión

La regla del editor funciona: mientras solo se deshace y se rehace, las acciones viajan de una pila a otra; en cuanto se hace una acción nueva (paso 7), `pilaRehacer` se vacía y lo anterior ya no se puede rehacer. Que A siga en el historial al final es justamente la consecuencia de esa regla.


## Reto 7 - Mini reto 6: verificación del historial y del último rehacer

### Qué se verificó

Se amplió `src/pruebas/editor.js` para comprobar, después de **cada** uno de los 8 pasos de la secuencia, tres cosas con ✅/❌:

| Verificación | Qué comprueba |
|---|---|
| Historial exacto | Que las atenciones de Lola estén en el orden correcto (por ejemplo `A → B → C`) |
| Tamaño y última atención | Que `obtenerTamanio()` y la propiedad `cola` de la lista coincidan con el historial; así se confirma que la lista no quedó con punteros desactualizados |
| Pilas | Que `pilaDeshacer` y `pilaRehacer` tengan exactamente las acciones esperadas, con el tope primero |

### Historial esperado después de cada paso

| Paso | Historial | Tamaño | Última |
|---|---|---|---|
| 1. `agregar` A | A | 1 | A |
| 2. `agregar` B | A → B | 2 | B |
| 3. `eliminar` A | B | 1 | B |
| 4. `deshacer` | A → B | 2 | B |
| 5. `deshacer` | A | 1 | A |
| 6. `rehacer` | A → B | 2 | B |
| 7. `agregar` C | A → B → C | 3 | C |
| 8. `rehacer` | A → B → C | 3 | C |

### El último `rehacer` no hace nada

En el paso 8 se guardó una "foto" del estado antes de llamar a `rehacer()` (historial, tamaño, última atención y las dos pilas) y otra después. Se comprobó que:

- `rehacer()` devuelve `false`.
- La foto de antes y la de después son idénticas: no cambió el historial, ni la lista, ni ninguna de las dos pilas.

Esto pasa porque en el paso 7 la acción nueva (`agregar` C) vació `pilaRehacer`, así que `desapilar()` devuelve `null` y `rehacer()` termina sin tocar nada.

### Resultado

Todas las verificaciones dan ✅. El historial queda exactamente como debe después de cada paso y el último `rehacer` no modifica nada. No hubo errores que documentar.

### Qué aprendí

- Verificar solo el texto del historial no basta: también conviene revisar `tamanio` y `cola` de la lista, porque son los punteros que se rompen primero si una inserción o eliminación está mal hecha (por ejemplo, al quitar o devolver la última atención).
- Comparar una "foto" del estado antes y después es una forma simple de comprobar que una operación **no hace nada**.

Historial actualizado de las mascotas atendidas
----------------------------------------
Toby (1 atención):
  - Control de vacunas (General), 8:00 a 8:20, espera 0 min
Luna (1 atención):
  - Intoxicación (Urgencia), 8:20 a 8:40, espera 10 min
Kira (1 atención):
  - Herida en pata (Urgencia), 8:40 a 9:00, espera 15 min
Rocky (1 atención):
  - Dificultad para respirar (Urgencia), 9:00 a 9:20, espera 0 min
Max (1 atención):
  - Revisión de piel (General), 9:20 a 9:40, espera 75 min
Simón (1 atención):
  - Corte de uñas (General), 9:40 a 10:00, espera 80 min
Nala (1 atención):
  - Desparasitación (General), 10:00 a 10:20, espera 80 min

Acciones en pilaDeshacer: 7