# Tarea 9 · Laboratorio de eventos

**Autor:** Eduard Sebastian Butuza · Desarrollo Web en Entorno Cliente (DWEC) · 2.º DAW · Curso 2026-27

Esta carpeta contiene una página con seis ejercicios de eventos, teclado, delegación, expresiones regulares y cookies. Para abrirla, carga la carpeta en VS Code, abre `index.html` con Live Server y prueba los apartados en el navegador.

## Capturas

### a) La página recién cargada

<img src="capturas/a-pagina.png" alt="La página recién cargada con mi nombre en la navbar" width="600">

Se ven mi nombre, los seis ejercicios y el ejercicio 6 sin preferencias guardadas.

### b) Ejercicios 1 y 2: formas de enganchar un evento y teclado

<img src="capturas/b-ej1-ej2.png" alt="El registro de los botones y las teclas pulsadas" width="600">

El registro muestra que `.onclick` guarda un solo manejador: al asignarlo otra vez, sustituye al anterior. En cambio, `addEventListener` permite añadir varios manejadores. `e.key` indica la tecla según lo que se escribe (por ejemplo, `A` con Mayús) y `e.code` identifica su posición física (`KeyA`). `preventDefault()` evita que se escriban letras o símbolos en el campo que solo admite cifras.

### c) Ejercicios 3 y 4: captura, burbujeo y delegación

<img src="capturas/c-ej3-ej4.png" alt="El orden de los manejadores y la lista de ideas" width="600">

Al pulsar en «interior», la captura baja desde «exterior» hasta «interior»; luego empieza el burbujeo. Como está activado `stopPropagation()` en «medio», el evento se detiene allí y no sigue subiendo. `target` es la caja pulsada y `currentTarget` es la caja cuyo manejador se está ejecutando. La lista usa delegación: un solo manejador en la lista detecta los clics que suben desde cada idea, incluso si se acaba de añadir.

### d) Ejercicio 5: expresiones regulares

<img src="capturas/d-ej5-regex.png" alt="Campos comprobados y teléfonos ocultos" width="600">

El DNI y el código postal son válidos. El teléfono falla porque solo tiene una cifra y debe tener nueve, empezando por 6, 7, 8 o 9. La matrícula falla porque necesita cuatro cifras y tres consonantes. `^` marca el inicio del texto y `$` el final, así se comprueba el valor completo. La `g` hace que se busquen todas las coincidencias; sin ella solo se ocultaría el primer teléfono.

### e) Ejercicio 6: preferencias en cookies

<img src="capturas/e-ej6-cookies.png" alt="La página en tema oscuro con las preferencias guardadas" width="600">

Después de guardar y recargar, `document.cookie` muestra las preferencias `nombre` y `tema`. El nombre se codifica para guardar sus caracteres correctamente. `max-age` indica cuánto duran (30 días), `path=/` permite usarlas en las páginas del sitio y `SameSite=Lax` limita cuándo se envían desde otros sitios. Para borrarlas, se guarda cada cookie con `max-age=0` y el mismo `path`.

## Reflexión

El burbujeo hace que el clic suba por los elementos padres. Gracias a eso, puedo usar un solo manejador para toda la lista, también para las ideas nuevas. Las expresiones regulares ayudan a revisar los datos, pero el servidor también debe validarlos. En una cookie guardaría preferencias; nunca contraseñas ni datos bancarios.

## Fuentes

- [Eventos del DOM (MDN)](https://developer.mozilla.org/en-US/docs/Web/API/Document_Object_Model/Events)
- [Event.preventDefault() (MDN)](https://developer.mozilla.org/en-US/docs/Web/API/Event/preventDefault)
- [Expresiones regulares en JavaScript (MDN)](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Regular_expressions)
- [Document.cookie (MDN)](https://developer.mozilla.org/en-US/docs/Web/API/Document/cookie)

## Uso de IA

he usado Chat gpt para ayudarme un poco con el codigo
