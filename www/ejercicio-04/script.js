// Ejercicio 04 · Mostrar fichero XML

const zonaResultados = document.getElementById("zonaResultados");
const botonMostrarXml = document.getElementById("botonMostrarXml");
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

function leerTextoDeEtiqueta(nodoPadre, nombreEtiqueta) {
  const nodoEncontrado = nodoPadre.getElementsByTagName(nombreEtiqueta)[0];
  return nodoEncontrado ? nodoEncontrado.textContent : "";
}

botonMostrarXml.addEventListener("click", () => {
  mostrarCargando();

  peticionXhr("GET", "practica.xml", (peticionTerminada) => {
    // responseXML ya es un documento XML que se recorre con el DOM
    const documentoXml = peticionTerminada.responseXML;

    if (!documentoXml) {
      mostrarMensaje("El fichero no es un XML válido", "error");
      return;
    }

    const nombrePractica = documentoXml.documentElement.getAttribute("nombre");
    const listaNodosEjercicio = documentoXml.getElementsByTagName("ejercicio");

    let filasTablaHtml = "";
    for (const nodoEjercicio of listaNodosEjercicio) {
      filasTablaHtml += `
        <tr>
          <td>${nodoEjercicio.getAttribute("numero")}</td>
          <td>${leerTextoDeEtiqueta(nodoEjercicio, "titulo")}</td>
          <td>${leerTextoDeEtiqueta(nodoEjercicio, "tecnica")}</td>
        </tr>`;
    }

    mostrarHtml(`
      <p><span class="etiqueta">${nombrePractica}</span> · ${listaNodosEjercicio.length} ejercicios</p>
      <table>
        <thead><tr><th>Nº</th><th>Título</th><th>Técnica</th></tr></thead>
        <tbody>${filasTablaHtml}</tbody>
      </table>`);
  });
});

botonLimpiar.addEventListener("click", () => {
  zonaResultados.innerHTML = "<p>Esperando petición…</p>";
});
