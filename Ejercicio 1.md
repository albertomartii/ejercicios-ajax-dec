[[AJAX]]
Tiene de nuevo:

```js
objetoAjax = new XMLHttpRequest();   // <- ESTO ES UNA CLASE
```
Como las notas lo dicen, inicias la clase para hacer peticiones al server, creando una nueva

```js
var destino = document.getElementById(idDiv);
```
Con esto se le indica que dentro del js, el sitio donde se va a ver los datos de lo que se reciba se va a llamar "destino"

```js
objetoAjax.open("GET", datos);
```
Con esto se le indica que lo que sea que sea datos, lo tiene que abrir y mostrar su contenido.

```js
objetoAjax.onreadystatechange = function() {
```
Esto hace que cada vez que cambie el estado de la conexión (0 - 1 - 2 - 3 - 4), se realice lo que hay dentro del { }.

```js
if (objetoAjax.readyState == 4 && objetoAjax.status == 200) {
```
Compruebas si el estado de la comunicación es "4-Completado", y si el resultado es "200 - Exitoso".

```js
destino.innerHTML = objetoAjax.responseText;
```
Con esto se le indica que destino está en el propio html, y que la respuesta va a ser Texto plano.

```js
objetoAjax.send(null);
```
Se le avisa al servidor de que no va a recibir información de vuelta.
