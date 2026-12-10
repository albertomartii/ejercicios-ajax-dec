// Ejercicio 03 · Cambio de imagen

const zonaResultados = document.getElementById("zonaResultados");
const imagenCambiante = document.getElementById("imagenCambiante");
const textoNombreImagen = document.getElementById("textoNombreImagen");
const botonCambioImagen = document.getElementById("botonCambioImagen");

const listaNombresImagenes = ["imagen-1.svg", "imagen-2.svg"];
let posicionImagenActual = 0;
let urlTemporalImagenAnterior = null;

// ---------- Ayudas para pintar estados ----------

function mostrarMensaje(textoMensaje, tipoMensaje = "exito") {
  zonaResultados.insertAdjacentHTML(
    "beforeend",
    `<div class="mensaje-estado mensaje-${tipoMensaje} aparecer">${textoMensaje}</div>`
  );
}

// ---------- Petición con XMLHttpRequest ----------

function peticionXhr(metodoHttp, urlDestino, alRecibirRespuesta, tipoRespuestaEsperada = "") {
  const peticionAjax = new XMLHttpRequest();
  peticionAjax.open(metodoHttp, urlDestino, true);

  // "blob" = queremos los bytes de la imagen, no texto
  peticionAjax.responseType = tipoRespuestaEsperada;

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

botonCambioImagen.addEventListener("click", () => {
  posicionImagenActual = (posicionImagenActual + 1) % listaNombresImagenes.length;
  const nombreImagenSiguiente = listaNombresImagenes[posicionImagenActual];

  peticionXhr("GET", nombreImagenSiguiente, (peticionTerminada) => {
    // Liberamos la URL temporal de la imagen anterior para no gastar memoria
    if (urlTemporalImagenAnterior) {
      URL.revokeObjectURL(urlTemporalImagenAnterior);
    }

    const urlTemporalImagenNueva = URL.createObjectURL(peticionTerminada.response);
    imagenCambiante.src = urlTemporalImagenNueva;
    imagenCambiante.alt = nombreImagenSiguiente;
    textoNombreImagen.textContent = nombreImagenSiguiente;
    urlTemporalImagenAnterior = urlTemporalImagenNueva;
  }, "blob");
});
