// Publicaciones del Repositorio — datos semilla.
//
// Cada entrada es una publicación visible para todos los visitantes.
// Campos:
//   id          identificador único (sin espacios)
//   titulo      título que se muestra en la tarjeta
//   tema        una de TEMAS_PUBLICACIONES
//   fecha       ISO 'AAAA-MM-DD'
//   descripcion texto corto (1-2 frases)
//   archivo     ruta del documento dentro del repositorio
//   tipo        pdf | docx | xlsx | pptx
//   origen      'embajada' (publicación propia) o 'externa' (documento externo
//               de importancia para la oficina); si falta, se muestra como embajada
//
// Para publicar un documento para todos:
//   1) sube el archivo a la carpeta publicaciones/ del repositorio,
//   2) añade su entrada a este arreglo y publica el cambio en GitHub Pages.
// Las publicaciones subidas desde el formulario de la página quedan solo en
// el dispositivo de quien las subió hasta que se agreguen aquí.
var PUBLICACIONES = [
  {
    id: 'resumen-reunion-foro-protecting-the-americas-01-12-2026',
    titulo: 'Resumen de la reunión de preparación del foro «Protegiendo las Américas» (1 de diciembre de 2026)',
    tema: 'Seguridad y defensa',
    fecha: '2026-12-01',
    descripcion: 'Resumen de la reunión preparatoria del foro «Protegiendo las Américas» (1 dic 2026, Sala de juntas piso 3): estado del foro, acuerdos y compromisos por persona. V.01.12.26 PM.',
    archivo: 'publicaciones/Resumen_Reunion_Protecting_the_Americas_V_12.01.26.docx',
    tipo: 'docx',
    origen: 'embajada'
  },
  {
    id: 'documento-maestro-centros-de-pensamiento',
    titulo: 'Documento maestro: centros de pensamiento relacionados con la Embajada',
    tema: 'Centros de pensamiento',
    fecha: '2026-12-01',
    descripcion: 'Qué son los centros de pensamiento, cómo se clasifican, los 40 centros con los que la Embajada sostiene relaciones, estrategias de relacionamiento y perfiles de directores clave y contactos.',
    archivo: 'publicaciones/Documento_Maestro_Centros_de_Pensamiento.docx',
    tipo: 'docx',
    origen: 'embajada'
  },
  {
    id: 'informe-visita-secretario-guerra-colombia',
    titulo: 'Informe, Colombia–Estados Unidos tras la visita del secretario de Guerra, Pete Hegseth',
    tema: 'Visita del secretario de Guerra a Colombia',
    fecha: '2026-11-20',
    descripcion: 'Informe sobre la visita del secretario de Guerra de EE. UU., Pete Hegseth, a Bogotá (18 nov 2026): posiciones oficiales de ambos gobiernos, cobertura de prensa y pasos a seguir. Versión definitiva V.20.11.26 AM.',
    archivo: 'publicaciones/Informe_Visita_Secretario_de_Guerra_Colombia.docx',
    tipo: 'docx',
    origen: 'embajada'
  },
  {
    id: 'local-1795206625038',
    titulo: 'Notas del encuentro entre Carlos Gónima, viceministro de Política Criminal y Justicia Restaurativa del Ministerio de Justicia y del Derecho, y personal de los comités de relaciones exteriores del Congreso de Estados Unidos',
    tema: 'Seguridad y defensa',
    fecha: '2026-11-20',
    descripcion: '',
    archivo: 'publicaciones/Notas_Gonima_Congreso_v19.11.26_PM.docx',
    tipo: 'docx',
    origen: 'embajada'
  },
  {
    id: 'local-1795206704886',
    titulo: 'Notas del encuentro entre el contralmirante, Carlos Gónima, viceministro de Política Criminal y Justicia Restaurativa del Ministerio de Justicia y del Derecho, y representantes de centros de pensamiento',
    tema: 'Comercio e inversión',
    fecha: '2026-11-20',
    descripcion: '',
    archivo: 'publicaciones/Notas_Centros_Pensamiento_v19.11.26_PM.docx',
    tipo: 'docx',
    origen: 'embajada'
  }
];

// Temáticas disponibles en el filtro y en el formulario de subida.
var TEMAS_PUBLICACIONES = [
  'Relación bilateral',
  'Seguridad y defensa',
  'Congreso',
  'Comercio e inversión',
  'Coyuntura',
  'Visita del secretario de Guerra a Colombia',
  'Migración y asuntos consulares',
  'Cultura y educación',
  'Derechos humanos',
  'Energía y ambiente',
  'Cooperación y desarrollo',
  'Centros de pensamiento'
];
