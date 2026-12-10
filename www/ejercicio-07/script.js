// Ejercicio 07 · Tabla de multiplicar con PHP (con parámetros GET)

const formularioEjercicio = document.getElementById("formularioEjercicio");
const campoNumeroTabla = document.getElementById("campoNumeroTabla");
const campoMultiplicarHasta = document.getElementById("campoMultiplicarHasta");
const zonaResultados = document.getElementById("zonaResultados");
const textoUrlPedida = document.getElementById("textoUrlPedida");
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
        // tabla.php responde 400 con el motivo si los parámetros no valen
        mostrarMensaje(peticionAjax.responseText || `Error ${peticionAjax.status}`, "error");
      }
    }
  };

  peticionAjax.onerror = () => mostrarMensaje("No se pudo conectar con el servidor", "error");
  peticionAjax.send(null);
}

// ---------- Lógica del ejercicio ----------

formularioEjercicio.addEventListener("submit", (eventoEnvio) => {
  eventoEnvio.preventDefault();

  const numeroTablaIntroducido = campoNumeroTabla.value.trim();
  const multiplicarHastaIntroducido = campoMultiplicarHasta.value.trim();

  if (numeroTablaIntroducido === "" || multiplicarHastaIntroducido === "") {
    mostrarMensaje("Rellena los dos campos antes de enviar", "aviso");
    return;
  }

  // Los parámetros van en la URL: tabla.php?numero=7&hasta=10
  const urlConParametros =
    "tabla.php?numero=" + encodeURIComponent(numeroTablaIntroducido) +
    "&hasta=" + encodeURIComponent(multiplicarHastaIntroducido);

  textoUrlPedida.textContent = urlConParametros;
  mostrarCargando();

  peticionXhr("GET", urlConParametros, (peticionTerminada) => {
    mostrarHtml(peticionTerminada.responseText);
  });
});

botonLimpiar.addEventListener("click", () => {
  formularioEjercicio.reset();
  textoUrlPedida.textContent = "";
  zonaResultados.innerHTML = "<p>Esperando petición…</p>";
});
