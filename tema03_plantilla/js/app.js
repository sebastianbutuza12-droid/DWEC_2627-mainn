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

  // Espero que "5" - 2 dé 3.
  console.log('"5" - 2 →', "5" - 2);

  // Espero que "5" + 2 dé 7.
  console.log('"5" + 2 →', "5" + 2);

  // Espero que "5" * 2 dé 10.
  console.log('"5" * 2 →', "5" * 2);

  // Espero que "10" + 5 dé 15.
  console.log('"10" + 5 →', "10" + 5);

  // Espero que "8" > 3 dé true.
  console.log('"8" > 3 →', "8" > 3);

  // Espero que con == el resultado sea true.
  console.log('5 == "5" →', 5 == "5");

  // Espero que con === el resultado sea false.
  console.log('5 === "5" →', 5 === "5");

  // Espero que 0 == false dé false.
  console.log("0 == false →", 0 == false);

  // Espero que 0 === false dé false.
  console.log("0 === false →", 0 === false);

  // Espero que null == undefined dé true.
  console.log("null == undefined →", null == undefined);

  // Espero que null === undefined dé false.
  console.log("null === undefined →", null === undefined);
}


// Ejercicio 4 · Tu ficha con plantillas de cadena
function ejercicio4() {
  console.log("--- Ejercicio 4 · Tu ficha con plantillas de cadena ---");

  // Tus datos, con const
  const nombre = "Eduard Sebastian Butuza";
  const ciclo = "Desarrollo de Aplicaciones Web";
  const curso = "2.º DAW";
  const aficion = "escuchar música";

  // Un dato que cambia, con let
  let horas = 2;
  horas += 1;

  // La ficha con plantilla de cadena: backticks (`) y ${ }
  const ficha = `Soy ${nombre}, estudio ${ciclo}, curso ${curso}, mi afición es ${aficion} y esta semana he estudiado ${horas} horas.`;
  alert(ficha);
  console.log("Ficha con plantilla:", ficha);

  const fichaConMas = "Soy " + nombre + ", estudio " + ciclo + ", curso " + curso +
    ", mi afición es " + aficion + " y esta semana he estudiado " + horas + " horas.";
  console.log("Ficha con +:", fichaConMas);
  console.log("¿Las dos fichas son iguales?", ficha === fichaConMas);

  // Recuerda: el error de dar otro valor a una const se provoca en la consola del navegador, no aquí.
}
