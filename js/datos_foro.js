// Perfiles y fichas de personas que están en Torio sin ser nodos del
// organigrama: asistentes al foro «Protecting the Americas» (base de la
// Embajada V17.11.26), agregados militares y un académico. Las fichas
// básicas llevan nombre, cargo, organización y correo; sin texto de
// perfil todavía.

// Partido por categoría el 1 dic 2026 (optimización diaria: datos_foro.js
// superó ~1 MB). Las entradas viven ahora en js/datos_foro_<categoria>.js,
// que hacen .push() sobre estos arreglos; el orden dentro de cada categoría
// se conserva y los conteos no cambian. Los cargadores (repositorio.html y
// la Agenda) deben cargar este archivo y luego los de categoría.
// El 15 dic 2026 «Otros» se partió en dos (datos_foro_otros.js +
// datos_foro_otros2.js, en ese orden) porque superó ~1 MB.
const PERFILES_EX = [];
const FICHAS_EX = [];
