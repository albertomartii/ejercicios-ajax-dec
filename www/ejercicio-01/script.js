// Ejercicio 01 · 1_visualizar-datos-txt

const formularioEjercicio = document.getElementById("formularioEjercicio");
const campoEntrada = document.getElementById("campoEntrada");
const zonaResultados = document.getElementById("zonaResultados");
const botonLimpiar = document.getElementById("botonLimpiar");

// ---------- Ayudas para pintar estados ----------

function mostrarCargando() {
  zonaResultados.innerHTML = '<div class="cargando"><span></span><span></span><span></span></div>';
}

function mostrarMensaje(textoMensaje, tipoMensaje = "exito") {
  // tipoMensaje: "exito" | "error" | "aviso"
  zonaResultados.innerHTML = `<div class="mensaje-estado mensaje-${tipoMensaje} aparecer">${textoMensaje}</div>`;
}

function mostrarHtml(contenidoHtml) {
  zonaResultados.innerHTML = `<div class="aparecer">${contenidoHtml}</div>`;
}

function mostrarJson(datosRecibidos) {
  mostrarHtml(`<pre>${JSON.stringify(datosRecibidos, null, 2)}</pre>`);
}

// ---------- Petición con XMLHttpRequest ----------

function peticionXhr(metodoHttp, urlDestino, alRecibirRespuesta, cuerpoPeticion = null) {
  const peticionAjax = new XMLHttpRequest();
  peticionAjax.open(metodoHttp, urlDestino, true);

  peticionAjax.onreadystatechange = function () {
    if (peticionAjax.readyState === 4) {
      if (peticionAjax.status >= 200 && peticionAjax.status < 300) {
        alRecibirRespuesta(peticionAjax.responseText);
      } else {
        mostrarMensaje(`Error ${peticionAjax.status}: ${peticionAjax.statusText}`, "error");
      }
    }
  };

  peticionAjax.onerror = () => mostrarMensaje("No se pudo conectar con el servidor", "error");

  if (cuerpoPeticion) {
    peticionAjax.setRequestHeader("Content-Type", "application/x-www-form-urlencoded");
  }
  peticionAjax.send(cuerpoPeticion);
}

// ---------- Petición con fetch ----------

async function peticionFetch(urlDestino, opcionesPeticion = {}) {
  const respuestaServidor = await fetch(urlDestino, opcionesPeticion);
  if (!respuestaServidor.ok) {
    throw new Error(`Error ${respuestaServidor.status}: ${respuestaServidor.statusText}`);
  }
  return respuestaServidor.json();
}

// ---------- Lógica del ejercicio ----------

formularioEjercicio.addEventListener("submit", async (eventoEnvio) => {
  eventoEnvio.preventDefault();
  const valorIntroducido = campoEntrada.value.trim();

  if (valorIntroducido === "") {
    mostrarMensaje("Escribe algo antes de enviar", "aviso");
    return;
  }

  mostrarCargando();

  try {
    // TODO: cambia la URL por la del ejercicio
    const datosRecibidos = await peticionFetch("https://jsonplaceholder.typicode.com/posts/1");
    mostrarJson(datosRecibidos);
  } catch (errorPeticion) {
    mostrarMensaje(errorPeticion.message, "error");
  }
});

botonLimpiar.addEventListener("click", () => {
  formularioEjercicio.reset();
  zonaResultados.innerHTML = "<p>Esperando petición…</p>";
});
