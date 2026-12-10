// Ejercicio 05 · Ejecutar fichero JavaScript

const zonaResultados = document.getElementById("zonaResultados");
const zonaCodigoRecibido = document.getElementById("zonaCodigoRecibido");
const botonEjecutarJs = document.getElementById("botonEjecutarJs");
const botonLimpiar = document.getElementById("botonLimpiar");

// ---------- Ayudas para pintar estados ----------

function mostrarCargando() {
  zonaResultados.innerHTML = '<div class="cargando"><span></span><span></span><span></span></div>';
}

function mostrarMensaje(textoMensaje, tipoMensaje = "exito") {
  zonaResultados.innerHTML = `<div class="mensaje-estado mensaje-${tipoMensaje} aparecer">${textoMensaje}</div>`;
}

function escaparHtml(textoSinEscapar) {
  return textoSinEscapar.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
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

botonEjecutarJs.addEventListener("click", () => {
  mostrarCargando();

  peticionXhr("GET", "codigo.js", (peticionTerminada) => {
    const codigoJsRecibido = peticionTerminada.responseText;
    zonaCodigoRecibido.innerHTML = `<pre class="aparecer">${escaparHtml(codigoJsRecibido)}</pre>`;

    try {
      // eval ejecuta el texto como código y devuelve el valor de la última expresión
      const valorDevueltoPorEval = eval(codigoJsRecibido);
      mostrarMensaje(valorDevueltoPorEval, "exito");
    } catch (errorDeEjecucion) {
      mostrarMensaje(`El código tiene un error: ${errorDeEjecucion.message}`, "error");
    }
  });
});

botonLimpiar.addEventListener("click", () => {
  zonaCodigoRecibido.innerHTML = "<p>Esperando petición…</p>";
  zonaResultados.innerHTML = "<p>Esperando petición…</p>";
});
