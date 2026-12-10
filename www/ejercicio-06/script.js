// Ejercicio 06 · Fecha del sistema con PHP (sin parámetros)

const zonaResultados = document.getElementById("zonaResultados");
const botonPedirFecha = document.getElementById("botonPedirFecha");
const botonLimpiar = document.getElementById("botonLimpiar");

// ---------- Ayudas para pintar estados ----------

function mostrarCargando() {
  zonaResultados.innerHTML = '<div class="cargando"><span></span><span></span><span></span></div>';
}

function mostrarMensaje(textoMensaje, tipoMensaje = "exito") {
  zonaResultados.innerHTML = `<div class="mensaje-estado mensaje-${tipoMensaje} aparecer">${textoMensaje}</div>`;
}

function mostrarHtml(contenidoHtml) {
  zonaResultados.innerHTML = `<div class="aparecer">${contenidoHtml}</div>`;
}

// ---------- Petición con XMLHttpRequest ----------

function peticionXhr(metodoHttp, urlDestino, alRecibirRespuesta) {
  const peticionAjax = new XMLHttpRequest();
  peticionAjax.open(metodoHttp, urlDestino, true);

  peticionAjax.onreadystatechange = function () {
    if (peticionAjax.readyState === 4) {
      if (peticionAjax.status >= 200 && peticionAjax.status < 300) {
        alRecibirRespuesta(peticionAjax);
      } else {
        mostrarMensaje(`Error ${peticionAjax.status}: no se encontró ${urlDestino}`, "error");
      }
    }
  };

  peticionAjax.onerror = () => mostrarMensaje("No se pudo conectar con el servidor", "error");
  peticionAjax.send(null);
}

// ---------- Lógica del ejercicio ----------

botonPedirFecha.addEventListener("click", () => {
  mostrarCargando();

  peticionXhr("GET", "fecha.php", (peticionTerminada) => {
    mostrarHtml(peticionTerminada.responseText);
  });
});

botonLimpiar.addEventListener("click", () => {
  zonaResultados.innerHTML = "<p>Esperando petición…</p>";
});
