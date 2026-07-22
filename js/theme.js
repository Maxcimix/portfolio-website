// Capturamos el botón y el elemento <html>
const botonTema = document.getElementById("theme-toggle");
const html = document.documentElement; // documentElement = <html>

// --- 1. Al cargar la página, revisamos si hay un tema guardado ---
const temaGuardado = localStorage.getItem("tema");
if (temaGuardado === "light") {
  html.classList.add("light-theme");
  botonTema.textContent = "☀️";
}

// --- 2. Al hacer clic, alternamos el tema ---
botonTema.addEventListener("click", function () {
  // toggle: si tiene la clase la quita, si no la tiene la añade
  html.classList.toggle("light-theme");

  // Comprobamos en qué tema quedó y guardamos la preferencia
  if (html.classList.contains("light-theme")) {
    localStorage.setItem("tema", "light");
    botonTema.textContent = "☀️";
  } else {
    localStorage.setItem("tema", "dark");
    botonTema.textContent = "🌙";
  }
});