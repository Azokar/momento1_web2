const nombres = [
  "Santiago Gómez", "Valentina Rojas", "Mateo Fernández", "Camila Torres",
  "Sebastián Ramírez", "Isabella Castro", "Nicolás Herrera", "Sofía Morales",
  "Alejandro Vargas", "Daniela Ortiz", "Andrés Guzmán", "Mariana López",
  "Diego Sánchez", "Laura Jiménez", "Felipe Cárdenas", "Paula Restrepo",
  "Julián Mejía", "Natalia Peña", "Carlos Duarte", "Gabriela Muñoz",
];

const roles = [
  "Profesor de Frontend y UX",
  "Profesora de Backend",
  "Profesor de Bases de Datos",
  "Profesora de Diseño UI",
  "Profesor de DevOps",
  "Profesora de QA y Testing",
];

const categorias = [
  "DESARROLLO WEB",
  "DISEÑO UX/UI",
  "BASES DE DATOS",
  "DEVOPS",
  "CALIDAD DE SOFTWARE",
];

const tagsPool = [
  ["React", "UI/UX", "Proyectos"],
  ["Node.js", "APIs", "SQL"],
  ["PostgreSQL", "Modelado", "JPA"],
  ["Figma", "Prototipado", "Accesibilidad"],
  ["Docker", "CI/CD", "Cloud"],
  ["Testing", "Automatización", "QA"],
];

const descripciones = [
  "Especialista en React, diseño web y metodologías de aprendizaje práctico, ayudando a estudiantes a crear proyectos reales y funcionales.",
  "Apasionado por enseñar buenas prácticas de programación y arquitectura de software en proyectos del mundo real.",
  "Enfocado en que cada estudiante entienda el porqué de cada línea de código, no solo el cómo.",
  "Amante del diseño centrado en el usuario y de construir interfaces simples pero efectivas.",
];

export const usuarios = Array.from({ length: 20 }, (_, i) => {
  const genero = i % 2 === 0 ? "men" : "women";
  const indice = Math.floor(i / 2);

  return {
    id: i + 1,
    nombre: nombres[i],
    categoria: categorias[i % categorias.length],
    rol: roles[i % roles.length],
    descripcion: descripciones[i % descripciones.length],
    tags: tagsPool[i % tagsPool.length],
    foto: `https://randomuser.me/api/portraits/${genero}/${indice}.jpg`,
    badge: "DOCENTE",
  };
});
