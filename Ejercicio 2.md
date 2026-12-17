[[AJAX]]
Es literalmente igual a [[Ejercicio 1]] en lo que a javascript se refiere.
Lo único que cambia es que en vez de recibir texto, recibe 2 html diferentes, que los procesa como texto.

Lo que tiene de nuevo, es la parte del html, que es:
```html
<a href="#" onclick="sacardatos('asincrono1.html', 'contenido');">Asinc 1</a>
<a href="#" onclick="sacardatos('asincrono2.html', 'contenido');">Asinc 2</a>
```
Que son 2 botones, para que cada uno active el "Traeme la web: asincronoX.html y me la enseñas en el espacio que he llamado 'contenido' ".