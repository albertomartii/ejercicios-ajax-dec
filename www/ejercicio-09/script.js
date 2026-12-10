// Ejercicio 09 · Indicador de espera (GIF animado mientras responde PHP)

const formularioEjercicio = document.getElementById("formularioEjercicio");
const campoSegundosEspera = document.getElementById("campoSegundosEspera");
const zonaResultados = document.getElementById("zonaResultados");
const textoEstadoPeticion = document.getElementById("textoEstadoPeticion");
const botonLimpiar = document.getElementById("botonLimpiar");

const nombresEstadosReadyState = ["0 · sin inicializar", "1 · abierto", "2 · cabeceras recibidas", "3 · cargando", "4 · completado"];

// ---------- Ayudas para pintar estados ----------

function mostrarGifDeEspera() {
  zonaResultados.innerHTML = `
    <div class="bloque-espera aparecer">
      <img src="cargando.gif" alt="Cargando…">
      <p>Esperando respuesta del servidor…</p>
    </div>`;
}

function mostrarMensaje(textoMensaje, tipoMensaje = "exito") {
  zonaResultados.innerHTML = `<div class="mensaje-estado mensaje-${tipoMensaje} aparecer">${textoMensaje}</div>`;
}

function mostrarHtml(contenidoHtml) {
  zonaResultados.innerHTML = `<div class="aparecer">${contenidoHtml}</div>`;
}

// ---------- Lógica del ejercicio ----------

formularioEjercicio.addEventListener("submit", (eventoEnvio) => {
  eventoEnvio.preventDefault();

  const segundosEsperaPedidos = campoSegundosEspera.value.trim() || "3";
  const peticionAjax = new XMLHttpRequest();
  peticionAjax.open("GET", "espera.php?segundos=" + encodeURIComponent(segundosEsperaPedidos), true);

  peticionAjax.onreadystatechange = function () {
    textoEstadoPeticion.textContent = "readyState " + nombresEstadosReadyState[peticionAjax.readyState];

    if (peticionAjax.readyState < 4) {
      // Mientras no esté completada, enseñamos el GIF (solo lo pintamos una vez)
      if (!zonaResultados.querySelector(".bloque-espera")) {
        mostrarGifDeEspera();
      }
      return;
    }

    // readyState 4: ha terminado, se quita el GIF y se pinta la respuesta
    if (peticionAjax.status === 200) {
      mostrarHtml(peticionAjax.responseText);
    } else {
      mostrarMensaje(`Error ${peticionAjax.status}: ${peticionAjax.statusText}`, "error");
    }
  };

  peticionAjax.onerror = () => mostrarMensaje("No se pudo conectar con el servidor", "error");

  mostrarGifDeEspera();
  peticionAjax.send(null);
});

botonLimpiar.addEventListener("click", () => {
  formularioEjercicio.reset();
  textoEstadoPeticion.textContent = "";
  zonaResultados.innerHTML = "<p>Esperando petición…</p>";
});
