document.addEventListener("DOMContentLoaded", function () {

  // Mensaje para el formulario de registrp, registrado exitosAMenteee 
  const formRegistro = document.querySelector(".form-registro");
  if (formRegistro) {
    formRegistro.addEventListener("submit", function (e) {
      e.preventDefault(); // Evita que se recargue la página

      alert("¡FELICIDADES, registro completado con éxito!\nGracias por inscribirte en Aprende Python.");
      formRegistro.reset(); // Limpia los campos del formulario
    });
  }

  // Mensaje para el formulario de contacto, el mensaje a sido enviadooo
  const formContacto = document.querySelector(".form-contacto");
  if (formContacto) {
    formContacto.addEventListener("submit", function (e) {
      e.preventDefault();

      alert("¡Mensaje enviado!\nNos pondremos en contacto contigo pronto.");
      formContacto.reset();
    });
  }

});