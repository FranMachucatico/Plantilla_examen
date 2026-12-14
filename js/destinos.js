// Carga los datos del catálogo; cambia la ruta si el JSON se guarda en otra ubicación.
async function cargarServicios() {
  // Esta ruta conecta el script con el JSON local y se resuelve desde index.html.
  fetch('./data/servicios.json')
    // Convierte el contenido JSON en objetos que JavaScript puede recorrer.
    .then(response => response.json())
    // Cada objeto servicio representa una tarjeta; los campos usados vienen del JSON.
    .then(servicios => {

      // Cambia este identificador si el contenedor del catálogo tiene otro id en el HTML.
      const catalogo = document.getElementById('servicios');

      // Recorre los elementos recibidos y construye una tarjeta para cada servicio.
      servicios.forEach(servicio => {

        // article agrupa el contenido independiente de una tarjeta.
        const tarjeta = document.createElement('article');

        // Los campos y las rutas de imagen proceden del JSON; sus rutas se resuelven desde index.html.
        tarjeta.innerHTML = `
        <figure>
          <img src="${servicio.imagen}" alt="${servicio.textoAlternativo}" />
        </figure>
        <div>
          <h3>${servicio.nombre}</h3>
          <p class="texto">${servicio.descripcion}</p>
        </div>
      `;

        // Inserta la tarjeta terminada dentro del catálogo seleccionado arriba.
        catalogo.appendChild(tarjeta);
      });
    });
}

// Ejecuta la carga una vez al procesar este archivo JavaScript.
cargarServicios();
