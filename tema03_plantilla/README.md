# Tarea 3 · Variables, tipos y conversiones

**Autor:** Eduard Sebastian Butuza · Desarrollo Web en Entorno Cliente (DWEC) · 2.º DAW · Curso 2026-27

En esta carpeta está la página de la tarea sobre variables y conversiones. Se puede abrir `index.html` con Live Preview en VS Code. Para ver los resultados, se abre la consola con F12 y se pulsa «Ejecutar» en cada ejercicio.

## Capturas

### a) La página entera

<img src="capturas/a-pagina.png" alt="Página completa con el nombre y los cuatro ejercicios" width="600">

Se ven mi nombre en la parte de arriba, los cuatro ejercicios y las predicciones que fallé.

### b) Consola del ejercicio 1

![Consola del ejercicio 1](capturas/b-consola-ej1.png)

Se ven los valores y tipos de las variables, incluido el caso de `null` y el cambio de `curso`.

### c) Consola del ejercicio 2

![Consola del ejercicio 2](capturas/c-consola-ej2.png)

Se ven las conversiones con `String()`, `Number()` y `Boolean()`.

### d) Consola del ejercicio 3

![Consola del ejercicio 3](capturas/d-consola-ej3.png)

Se ven los resultados de las operaciones y las comparaciones con `==` y `===`.

### e) Consola del ejercicio 4, con el error de la const

![Consola del ejercicio 4 con el error de la const](capturas/e-consola-ej4.png)

Se ve el error que sale al cambiar una constante y el resultado de las dos formas de crear la ficha.

## Reflexión

Me sorprendió que `Number("12abc")` salga como `NaN`, porque empieza por números. También vi que al sumar texto y números se juntan, por ejemplo, `"5" + 2` da `"52"`. En cambio, al multiplicar, JavaScript convierte el texto en número. Con `Boolean("texto")` sale `true`, porque el texto no está vacío. El ejercicio me ayudó a ver mejor la diferencia entre `==` y `===`.

## Fuentes

- [Gramática y tipos de JavaScript — MDN](https://developer.mozilla.org/es/docs/Web/JavaScript/Guide/Grammar_and_types)
- [Expresiones y operadores — MDN](https://developer.mozilla.org/es/docs/Web/JavaScript/Guide/Expressions_and_operators)

## Uso de IA

He usado ChatGPT para resolver dudas y revisar el código de los ejercicios. Después comprobé los resultados en la consola del navegador.
