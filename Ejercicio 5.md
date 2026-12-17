En este ejercicio, vamos a hacer lo mismo que en el [[Ejercicio 1]] pero en vez de ver el texto que hay en un .txt, vamos a ejecutar el código de un archivo .js.
Esto se hace con:
```js
const peticionAjax = objetoAjax.responseText;
eval(peticionAjax);
```

El .js a ejecutar, contiene:
```js
alert("WHASSAAAAAAAAAAAA");

document.getElementById("resultado").textContent = "El código se ha ejecutado correctamente.";
```
Por lo que creará una alerta en la web, y al cerrarla buscará en el div "resultado" para reescribir el contenido que sea texto por:
"El código se ha ejecutado correctamente".
