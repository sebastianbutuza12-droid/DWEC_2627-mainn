/*
  Tarea 10 · DWEC · Eduard Sebastian Butuza
  Cafetería con patrones.

  app.js es el CONTROLADOR: escucha a la página y le pide cosas al modelo (el pedido).
  No pinta nada: la vista se entera sola de los cambios, porque está suscrita al pedido.

  Controla la carta y conecta el modelo del pedido con la vista.
*/

// ============================================================
// Ejercicio 1 · Módulos: lo que usa el controlador
// ============================================================

import { crearBebida, anadirExtra } from "./bebidas.js";
import { Pedido } from "./pedido.js";
import { pintarPedido, pintarContador, anotar, firmar } from "./vista.js";

console.log("app.js cargado como módulo");


// ============================================================
// El pedido único (Singleton): toda la página trabaja con la misma instancia.
// ============================================================

const pedido = Pedido.obtener();


// ============================================================
// Ejercicio 3 · Los observadores: las partes de la vista que se actualizan solas
// ============================================================

pedido.suscribir(pintarPedido);
pedido.suscribir(pintarContador);
pedido.suscribir(anotar);
pedido.suscribir(firmar);


// ============================================================
// Añadir una bebida usando la fábrica y los decoradores.
// ============================================================

document.querySelector("#carta").addEventListener("submit", (e) => {
  e.preventDefault();
  const datos = new FormData(e.target);

  let bebida = crearBebida(datos.get("bebida"));         // la Factoría
  if (bebida === null) {
    return;
  }
  for (const extra of datos.getAll("extra")) {           // los Decoradores, uno sobre otro
    bebida = anadirExtra(bebida, extra);
  }

  pedido.anadir(bebida);                                 // el modelo avisa, y la vista se pinta sola
  console.log(`Añadida: ${bebida.nombre} (${bebida.precio().toFixed(2)} €)`);
});


// ============================================================
// Quitar y vaciar: el controlador solo modifica el modelo.
// ============================================================

// Delegación: un solo manejador para los botones × de todas las líneas
document.querySelector("#lineas").addEventListener("click", (e) => {
  if (e.target.classList.contains("btn-close")) {
    pedido.quitar(Number(e.target.dataset.posicion));
    console.log("Quitada la línea", e.target.dataset.posicion);
  }
});

document.querySelector("#vaciar").addEventListener("click", () => {
  pedido.vaciar();
  console.log("Pedido vaciado");
});

pedido.notificar();
