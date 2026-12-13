// Referencias al formulario y a la región que anuncia el resultado
const formulario = document.getElementById("formularioConsulta");
const estadoFormulario = document.getElementById("estadoFormulario");

// Permite reiniciar el tiempo visible del aviso en cada envío válido
let temporizadorAviso;

// Verifica que los elementos necesarios existan antes de registrar el evento
if (!formulario || !estadoFormulario) {
  console.error("No se encontraron el formulario o su estado accesible.");
} else {
  formulario.addEventListener("submit", (evento) => {
    // Impide enviar los datos porque este formulario solo es una demostración
    evento.preventDefault();
    window.clearTimeout(temporizadorAviso);

    // Anuncia la validación y muestra el aviso sin mover el foco
    estadoFormulario.textContent =
      "Formulario validado. Esta demostración no envía ni guarda datos.";
    estadoFormulario.classList.add("mensajeTemporalVisible");

    // Oculta el aviso tras cinco segundos y limpia la región accesible
    temporizadorAviso = window.setTimeout(() => {
      estadoFormulario.classList.remove("mensajeTemporalVisible");
      estadoFormulario.textContent = "";
    }, 5000);
  });
}
