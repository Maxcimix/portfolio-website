// Capturamos el formulario y los elementos que usaremos
const formulario = document.getElementById("contact-form");
const mensajeExito = document.getElementById("form-success");

// Escuchamos el evento "submit" (cuando se pulsa Enviar)
formulario.addEventListener("submit", function (evento) {
  evento.preventDefault(); // 👈 Evita que la página se recargue

  // Si todo es válido, mostramos éxito (lo completamos abajo)
  if (validarFormulario()) {
    mensajeExito.textContent = "✅ ¡Mensaje enviado con éxito!";
    formulario.reset(); // Limpia los campos
  }
});

function validarFormulario() {
  let esValido = true;

  // --- Capturamos los campos y sus casilleros de error ---
  const nombre = document.getElementById("name");
  const email = document.getElementById("email");
  const mensaje = document.getElementById("message");

  const nombreError = document.getElementById("name-error");
  const emailError = document.getElementById("email-error");
  const mensajeError = document.getElementById("message-error");

  // Limpiamos errores previos
  nombreError.textContent = "";
  emailError.textContent = "";
  mensajeError.textContent = "";
  mensajeExito.textContent = "";

  // --- Validar Nombre (no vacío) ---
  if (nombre.value.trim() === "") {
    nombreError.textContent = "Por favor ingresa tu nombre.";
    esValido = false;
  }

  // --- Validar Email (formato correcto) ---
  const patronEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (email.value.trim() === "") {
    emailError.textContent = "Por favor ingresa tu email.";
    esValido = false;
  } else if (!patronEmail.test(email.value.trim())) {
    emailError.textContent = "El email no tiene un formato válido.";
    esValido = false;
  }

  // --- Validar Mensaje (mínimo 10 caracteres) ---
  if (mensaje.value.trim().length < 10) {
    mensajeError.textContent = "El mensaje debe tener al menos 10 caracteres.";
    esValido = false;
  }

  return esValido;
}

// Seleccionamos todos los elementos con la clase "fade-in"
const elementosAnimados = document.querySelectorAll(".fade-in");

// Creamos el observador
const observador = new IntersectionObserver(function (entradas) {
  entradas.forEach(function (entrada) {
    // Si el elemento está visible en pantalla...
    if (entrada.isIntersecting) {
      entrada.target.classList.add("visible"); // ...le añadimos "visible"
    }
  });
}, {
  threshold: 0.15  // Se activa cuando el 15% del elemento es visible
});

// Le decimos al observador que vigile cada elemento
elementosAnimados.forEach(function (elemento) {
  observador.observe(elemento);
});


const botonArriba = document.getElementById("back-to-top");

// --- 1. Mostrar/ocultar el botón según el scroll ---
window.addEventListener("scroll", function () {
  if (window.scrollY > 300) {   // Si bajaste más de 300px...
    botonArriba.classList.add("visible");
  } else {
    botonArriba.classList.remove("visible");
  }
});

// --- 2. Al hacer clic, subir suavemente al inicio ---
botonArriba.addEventListener("click", function () {
  window.scrollTo({
    top: 0,
    behavior: "smooth"   // Subida suave
  });
});