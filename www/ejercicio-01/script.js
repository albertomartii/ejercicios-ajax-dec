// Ejercicio 01 · Mostrar fichero de texto
// Igual que el ejemplo guía: se crea el objeto XMLHttpRequest y se pide un .txt

var objetoPeticionAjax = false;

if (window.XMLHttpRequest) {
  // Navegadores modernos
  objetoPeticionAjax = new XMLHttpRequest();
} else if (window.ActiveXObject) {
  // Internet Explorer antiguo
  objetoPeticionAjax = new ActiveXObject("Microsoft.XMLHTTP");
}

function sacarDatos(urlFicheroTexto, idCapaDestino) {
  if (objetoPeticionAjax) {
    var capaDestino = document.getElementById(idCapaDestino);

    objetoPeticionAjax.open("GET", urlFicheroTexto);

    objetoPeticionAjax.onreadystatechange = function () {
      // 4 = completado · 200 = OK
      if (objetoPeticionAjax.readyState == 4 && objetoPeticionAjax.status == 200) {
        capaDestino.innerHTML = '<pre class="aparecer">' + objetoPeticionAjax.responseText + "</pre>";
      }
    };

    objetoPeticionAjax.send(null);
  }
}

document.getElementById("botonLimpiar").addEventListener("click", function () {
  document.getElementById("zonaResultados").innerHTML = "<p>Mostrará el contenido del fichero.</p>";
});
