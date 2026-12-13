// Parámetros que cambian según tu proyecto o examen:
// - rutaJson: ruta al archivo JSON relativo al HTML.
// - idContenedor: id del elemento HTML donde se insertan las tarjetas.
// - idEstado: id del elemento donde se muestra el aviso de carga o error.
const rutaJson = "./data/datos.json";
const idContenedor = "contenedorServicios";
const idEstado = "estadoCatalogo";

// Escapa caracteres especiales para evitar que datos del JSON se interpreten como HTML (MDN Web Docs: String.prototype.replace).
function escaparTexto(valor) {
  return String(valor ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

// Carga los datos desde el JSON, comprueba respuesta.ok y pinta las tarjetas con innerHTML.
async function cargarServicios() {
  const contenedor = document.getElementById(idContenedor);
  const estado = document.getElementById(idEstado);

  if (!contenedor || !estado) {
    return;
  }

  try {
    // fetch() pide el JSON y respuesta.ok comprueba que el estado HTTP sea correcto (MDN Web Docs: Fetch API, Response.ok).
    const respuesta = await fetch(rutaJson);
    if (!respuesta.ok) {
      throw new Error(`Error HTTP ${respuesta.status}`);
    }

    const servicios = await respuesta.json();
    contenedor.innerHTML = "";

    // Claves esperadas en cada objeto: imagenElemento, textoAlternativo, nombreElemento, descripcionElemento.
    servicios.forEach((servicio) => {
      const tarjeta = document.createElement("article");
      const imagen = escaparTexto(servicio.imagenElemento);
      const alt = escaparTexto(servicio.textoAlternativo || servicio.nombreElemento);
      const nombre = escaparTexto(servicio.nombreElemento);
      const descripcion = escaparTexto(servicio.descripcionElemento);

      // innerHTML inserta la estructura de tarjeta de forma directa a partir de una plantilla de texto (MDN Web Docs: Element.innerHTML).
      tarjeta.innerHTML = `
        <figure>
          <img src="${imagen}" alt="${alt}" width="800" height="500" loading="lazy">
        </figure>
        <div>
          <h3>${nombre}</h3>
          <p>${descripcion}</p>
        </div>
      `;

      contenedor.appendChild(tarjeta);
    });

    estado.textContent = "";
  } catch (error) {
    estado.textContent = "No se han podido cargar los datos desde el JSON.";
    console.error("Error al cargar servicios:", error);
  }
}

cargarServicios();