// Ejercicio 08 · Mostrar fichero JSON

const zonaResultados = document.getElementById("zonaResultados");
const zonaJsonEnBruto = document.getElementById("zonaJsonEnBruto");
const botonMostrarJson = document.getElementById("botonMostrarJson");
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

botonMostrarJson.addEventListener("click", () => {
  mostrarCargando();

  peticionXhr("GET", "modulos.json", (peticionTerminada) => {
    let datosDelCiclo;

    try {
      // El servidor manda texto: JSON.parse lo convierte en un objeto de JavaScript
      datosDelCiclo = JSON.parse(peticionTerminada.responseText);
    } catch (errorDeFormato) {
      mostrarMensaje("El fichero no es un JSON válido", "error");
      return;
    }

    zonaJsonEnBruto.innerHTML = `<pre class="aparecer">${JSON.stringify(datosDelCiclo, null, 2)}</pre>`;

    const tarjetasModulosHtml = datosDelCiclo.modulos
      .map((moduloDelCiclo) => `
        <div class="tarjeta">
          <span class="etiqueta">${moduloDelCiclo.curso}º curso</span>
          <div class="dato-grande">${moduloDelCiclo.siglas}</div>
          <p>${moduloDelCiclo.nombre}</p>
        </div>`)
      .join("");

    mostrarHtml(`
      <p><span class="etiqueta">${datosDelCiclo.ciclo}</span> · ${datosDelCiclo.modulos.length} módulos</p>
      <div class="rejilla-tarjetas">${tarjetasModulosHtml}</div>`);
  });
});

botonLimpiar.addEventListener("click", () => {
  zonaResultados.innerHTML = "<p>Esperando petición…</p>";
  zonaJsonEnBruto.innerHTML = "<p>Esperando petición…</p>";
});
