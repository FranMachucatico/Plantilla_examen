// Ruta del JSON y nodos HTML que reciben las tarjetas y el estado
const rutaJson = "./data/datos.json";
const idContenedor = "contenedorServicios";
const idEstado = "estadoCatalogo";

// Campos textuales obligatorios en cada destino
const camposTextoServicio = [
  "nombreElemento",
  "descripcionElemento",
  "imagenElemento",
  "textoAlternativo",
  "atribucionImagen",
  "enlaceAtribucion",
];

// Acepta HTTPS o HTTP/archivo si el origen coincide con el de la página
function esRutaSegura(valor) {
  if (typeof valor !== "string" || valor.trim() === "") {
    return false;
  }

  try {
    const url = new URL(valor, window.location.href);
    return url.protocol === "https:"
      || (url.origin === window.location.origin && ["http:", "file:"].includes(url.protocol));
  } catch {
    return false;
  }
}

// Comprueba el tipo y el contenido de cada destino antes de crear elementos
function validarServicios(servicios) {
  if (!Array.isArray(servicios)) {
    throw new Error("El JSON del catálogo debe contener un array.");
  }

  servicios.forEach((servicio, indice) => {
    if (!servicio || typeof servicio !== "object" || Array.isArray(servicio)) {
      throw new Error(`El elemento ${indice + 1} del catálogo no es un objeto válido.`);
    }

    if (camposTextoServicio.some((campo) =>
      typeof servicio[campo] !== "string"
      || servicio[campo].trim() === "")) {
      throw new Error(`Al elemento ${indice + 1} del catálogo le faltan campos de texto.`);
    }

    // Las atribuciones deben usar HTTPS; las imágenes también admiten rutas locales seguras
    if (
      !esRutaSegura(servicio.imagenElemento)
      || !esRutaSegura(servicio.enlaceAtribucion)
      || !servicio.enlaceAtribucion.startsWith("https://")) {
      throw new Error(`El elemento ${indice + 1} contiene una ruta no segura.`);
    }

    // Las dimensiones positivas permiten reservar el espacio de cada imagen
    if (![servicio.anchoImagen, servicio.altoImagen].every(
      (dimension) => Number.isInteger(dimension) && dimension > 0
    )) {
      throw new Error(`El elemento ${indice + 1} tiene dimensiones de imagen no válidas.`);
    }
  });

  return servicios;
}

// Crea un elemento opcionalmente con texto sin interpretarlo como HTML
function crearElemento(etiqueta, texto) {
  const elemento = document.createElement(etiqueta);
  if (texto) {
    elemento.textContent = texto;
  }
  return elemento;
}

// Construye una tarjeta con nodos DOM y atributos validados
function crearTarjeta(servicio) {
  const tarjeta = crearElemento("article");
  const figura = crearElemento("figure");
  const imagen = crearElemento("img");
  const contenido = crearElemento("div");
  const titulo = crearElemento("h3", servicio.nombreElemento);
  const descripcion = crearElemento("p", servicio.descripcionElemento);
  const atribucion = crearElemento("p");
  const textoPequeno = crearElemento("small");
  const enlaceAtribucion = crearElemento("a", servicio.atribucionImagen);

  imagen.setAttribute("src", servicio.imagenElemento);
  imagen.setAttribute("alt", servicio.textoAlternativo);
  imagen.setAttribute("width", servicio.anchoImagen);
  imagen.setAttribute("height", servicio.altoImagen);
  imagen.setAttribute("loading", "lazy");
  imagen.setAttribute("decoding", "async");
  enlaceAtribucion.setAttribute("href", servicio.enlaceAtribucion);
  textoPequeno.append("Imagen: ", enlaceAtribucion);
  atribucion.append(textoPequeno);
  contenido.append(titulo, descripcion, atribucion);
  figura.append(imagen);
  tarjeta.append(figura, contenido);

  return tarjeta;
}

// Carga el catálogo, crea sus tarjetas y comunica el resultado en aria-live
async function cargarServicios() {
  const contenedor = document.getElementById(idContenedor);
  const estado = document.getElementById(idEstado);

  if (!contenedor || !estado) {
    // Informa del error de configuración si falta un nodo requerido
    console.error("No se encontraron el contenedor o el estado del catálogo en el HTML.");
    return;
  }

  try {
    const respuesta = await fetch(rutaJson);
    if (!respuesta.ok) {
      throw new Error(`Error HTTP ${respuesta.status}`);
    }

    // Valida toda la respuesta antes de reemplazar el contenido del catálogo
    const servicios = validarServicios(await respuesta.json());
    contenedor.replaceChildren(...servicios.map(crearTarjeta));

    // Anuncia cuántos destinos se cargaron o si el catálogo está vacío
    estado.textContent = servicios.length
      ? `Catálogo cargado: ${servicios.length} destinos.`
      : "No hay destinos disponibles.";
  } catch (error) {
    // Muestra un mensaje comprensible y conserva el detalle técnico en consola
    estado.textContent = "No se han podido cargar los destinos desde el JSON.";
    console.error("Error al cargar destinos:", error);
  }
}

// Inicia la carga cuando el script encuentra el documento preparado
cargarServicios();
