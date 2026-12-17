En este ejercicio, creamos un objeto XML con :
```js
var xmlDoc = objetoAjax.responseXML;
```
Y nos ponemos a buscar dentro de él con un for, anotando cada resultado en una lista.

 ---
  
Primero buscamos el nombre de las cabeceras (Cada "Cajón"), que es "circuito".
```js
var listaCircuitos = xmlDoc.getElementsByTagName("circuito");
```

Dentro de cada "Cajón" llamado "circuito", sacamos cada "subcajón" que se llame "nombre", y de este nos guardamos el texto que tenga dentro con:
```js
var nombre = listaCircuitos[i].getElementsByTagName("nombre")[0].textContent;
```

Para guardar la lista de nombres y (en este caso) ubicaciónes de los circuitos, hemos creado el principio de una lista html con:
```js
var resultado = "<ul>";
```
Y en cada circlo del for, hemos añadido un índice a esta lista con:
```js
resultadoHTML += "<li><b>" + nombre + "</b> - " + ubicacion + "</li>";
```
Para que no se nos líe, cerramos la lista al salir del for con:
```js
resultadoHTML += "</ul>";
```
