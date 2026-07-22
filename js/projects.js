// Array = lista. Cada proyecto es un objeto {} con sus propiedades.
const proyectos = [
  {
    titulo: "Portafolio Web",
    descripcion: "Mi portafolio personal hecho con HTML, CSS y JS vanilla.",
    tecnologias: ["HTML", "CSS", "JavaScript"],
    enlace: "#"
  },
  {
    titulo: "App del Clima",
    descripcion: "Consulta el clima de cualquier ciudad usando una API.",
    tecnologias: ["JavaScript", "API"],
    enlace: "#"
  },
  {
    titulo: "Lista de Tareas",
    descripcion: "Gestor de tareas con guardado en localStorage.",
    tecnologias: ["JavaScript", "localStorage"],
    enlace: "#"
  }
];

// 1. Encontramos el contenedor por su id
const contenedor = document.getElementById("projects-container");

// 2. Recorremos cada proyecto de la lista
proyectos.forEach(function (proyecto) {

  // 3. Creamos las etiquetas de tecnologías (badges)
  const tecnologiasHTML = proyecto.tecnologias
    .map(function (tech) {
      return `<span class="tech-badge">${tech}</span>`;
    })
    .join("");

  // 4. Creamos el HTML completo de la tarjeta
  const tarjetaHTML = `
    <div class="project-card">
      <h3>${proyecto.titulo}</h3>
      <p>${proyecto.descripcion}</p>
      <div class="project-card__techs">${tecnologiasHTML}</div>
      <a href="${proyecto.enlace}" class="project-card__link">Ver proyecto →</a>
    </div>
  `;

  // 5. Inyectamos la tarjeta dentro del contenedor
  contenedor.innerHTML += tarjetaHTML;
});