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

Mini reto 4: revisión de los seis casos ejecutados 🐾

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