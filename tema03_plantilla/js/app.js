/*
  Tarea 3 · DWEC · [Tu nombre y apellidos]
  Variables, tipos y conversiones.

  Cómo usar esta plantilla:
  · Hay una función por ejercicio. Cada una se ejecuta al pulsar su botón «Ejecutar» de index.html.
  · Escribe tu código DENTRO de cada función, donde pone TODO. Cuando lo hagas, borra el TODO.
  · Solo console.log() y alert(): el JavaScript no escribe nada dentro de la página.
  · let y const, nunca var. Comillas rectas (" o ').
*/

console.log("app.js cargado: pulsa «Ejecutar» en cada ejercicio");


// Ejercicio 1 · Variables y typeof
function ejercicio1() {
  console.log("--- Ejercicio 1 · Variables y typeof ---");

  // Ejemplo: una variable y su typeof en la consola
  const edad = 20;   // number
  console.log("edad =", edad, "→", typeof edad);

  const saludo = "Hola";
  const activo = true;
  const nada = null;
  const sinValor = undefined;
  const grande = 10n;
  let curso;

  console.log("saludo =", saludo, "→", typeof saludo);
  console.log("activo =", activo, "→", typeof activo);
  console.log("nada =", nada, "→", typeof nada);
  console.log("sinValor =", sinValor, "→", typeof sinValor);
  console.log("grande =", grande, "→", typeof grande);
  console.log("curso antes =", curso, "→", typeof curso);

  curso = "2.º DAW";
  console.log("curso después =", curso, "→", typeof curso);
}


// Ejercicio 2 · Conversiones explícitas
// Escribe el comentario «espero …» ANTES de ejecutar. Si fallas, no lo cambies: márcalo en la tabla de la página.
function ejercicio2() {
  console.log("--- Ejercicio 2 · Conversiones explícitas ---");

  // Antes de probar cada conversión, escribo lo que creo que va a salir.
  // Espero que String(123) devuelva "123".
  const a = String(123);
  console.log("String(123) →", a, typeof a);

  // Espero que Number("123") devuelva 123.
  const b = Number("123");
  console.log('Number("123") →', b, typeof b);

  // Espero que Number("12abc") devuelva 12.
  const c = Number("12abc");
  console.log('Number("12abc") →', c, typeof c);

  // Espero que Number("") devuelva 0.
  const d = Number("");
  console.log('Number("") →', d, typeof d);

  // Espero que Number(true) devuelva 1.
  const e = Number(true);
  console.log("Number(true) →", e, typeof e);

  // Espero que Boolean(0) devuelva false.
  const f = Boolean(0);
  console.log("Boolean(0) →", f, typeof f);

  // Espero que Boolean("texto") devuelva false.
  const g = Boolean("texto");
  console.log('Boolean("texto") →', g, typeof g);

  // Espero que Boolean("") devuelva false.
  const h = Boolean("");
  console.log('Boolean("") →', h, typeof h);
}


// Ejercicio 3 · Coerción y comparaciones
function ejercicio3() {
  console.log("--- Ejercicio 3 · Coerción y comparaciones ---");

  // Ejemplo: una expresión que mezcla tipos
  console.log('"5" - 2 →', "5" - 2);   // espero [tu predicción]

  // TODO: cinco expresiones más que mezclen tipos (al menos dos inventadas por ti), cada una con su «espero …».

  // Ejemplo: la misma pareja comparada con == y con ===
  console.log('5 == "5" →', 5 == "5");     // espero [tu predicción]
  console.log('5 === "5" →', 5 === "5");   // espero [tu predicción]

  // TODO: haz lo mismo con 0 y false, y con null y undefined.
}


// Ejercicio 4 · Tu ficha con plantillas de cadena
function ejercicio4() {
  console.log("--- Ejercicio 4 · Tu ficha con plantillas de cadena ---");

  // Tus datos, con const
  const nombre = "[Tu nombre]";
  // TODO: ciclo, curso y una afición, también con const.

  // Un dato que cambia, con let
  // TODO: por ejemplo, las horas que has estudiado esta semana. Después súmale algo con +=.

  // La ficha con plantilla de cadena: backticks (`) y ${ }
  const ficha = `Soy ${nombre}.`;
  // TODO: completa la ficha con todos tus datos y muéstrala con alert() y en la consola.

  // TODO: escribe la misma ficha concatenando con + en una constante fichaConMas y muéstrala en la consola.
  // TODO: compara las dos con === y muestra el resultado en la consola: tiene que salir true.

  // Recuerda: el error de dar otro valor a una const se provoca en la consola del navegador, no aquí.
}
