const Editor = require("../dominio/Editor")

function verificar(descripcion, condicion) {
  console.log(condicion ? "✅" : "❌", descripcion);
}

// Historial de Lola en una línea: "A → B → C"
function textoHistorial(editor) {
  const historial = editor.registro.obtenerHistorial("Lola");
  if (historial === null) {
    return "vacío";
  }
  const motivos = [];
  historial.recorrer((atencion) => {
    motivos.push(atencion.motivo);
  });
  if (motivos.length === 0) {
    return "vacío";
  }
  return motivos.join(" → ");
}

// Contenido de una pila, empezando por el tope. Como Pila no tiene un método
// para listar, se recorren los nodos desde el tope con un while.
function textoPila(pila) {
  const partes = [];
  let actual = pila.tope;
  while (actual !== null) {
    partes.push(actual.dato.tipo + " " + actual.dato.atencion.motivo);
    actual = actual.siguiente;
  }
  if (partes.length === 0) {
    return "vacía";
  }
  return partes.join(", ");
}

function mostrar(paso, editor, esperado) {
  const historial = textoHistorial(editor);
  const deshacer = textoPila(editor.pilaDeshacer);
  const rehacer = textoPila(editor.pilaRehacer);

  console.log(paso);
  console.log("  Historial de Lola:           " + historial);
  console.log("  pilaDeshacer (tope primero): " + deshacer);
  console.log("  pilaRehacer (tope primero):  " + rehacer);
  verificar(
    paso,
    historial === esperado.historial &&
      deshacer === esperado.deshacer &&
      rehacer === esperado.rehacer
  );
  console.log("");
}

const editor = new Editor();
const A = { motivo: "A" };
const B = { motivo: "B" };
const C = { motivo: "C" };

editor.agregar("Lola", A);
mostrar("1. agregar A", editor, {
  historial: "A",
  deshacer: "agregar A",
  rehacer: "vacía",
});

editor.agregar("Lola", B);
mostrar("2. agregar B", editor, {
  historial: "A → B",
  deshacer: "agregar B, agregar A",
  rehacer: "vacía",
});

editor.eliminar("Lola", (atencion) => atencion === A);
mostrar("3. eliminar A", editor, {
  historial: "B",
  deshacer: "eliminar A, agregar B, agregar A",
  rehacer: "vacía",
});

editor.deshacer();
mostrar("4. deshacer", editor, {
  historial: "A → B",
  deshacer: "agregar B, agregar A",
  rehacer: "eliminar A",
});

editor.deshacer();
mostrar("5. deshacer", editor, {
  historial: "A",
  deshacer: "agregar A",
  rehacer: "agregar B, eliminar A",
});

editor.rehacer();
mostrar("6. rehacer", editor, {
  historial: "A → B",
  deshacer: "agregar B, agregar A",
  rehacer: "eliminar A",
});

editor.agregar("Lola", C);
mostrar("7. agregar C", editor, {
  historial: "A → B → C",
  deshacer: "agregar C, agregar B, agregar A",
  rehacer: "vacía",
});

const resultado = editor.rehacer();
verificar("8. rehacer con la pila vacía devuelve false", resultado === false);
mostrar("8. rehacer", editor, {
  historial: "A → B → C",
  deshacer: "agregar C, agregar B, agregar A",
  rehacer: "vacía",
});