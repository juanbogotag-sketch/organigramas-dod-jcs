// Repositorio — base de datos de perfiles (Embajada de Colombia en Estados Unidos).
// Fuentes: Poder Ejecutivo desde js/data.js + js/photos.js (los mismos datos
// del organigrama); centros de pensamiento desde js/datos_ct.js + js/photos_ct.js.
(function () {
  const $ = s => document.querySelector(s);
  const esc = s => String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  const norm = s => String(s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();

  // ---------- Idioma global de la interfaz (24 nov 2026, orden de Juan) ----------
  // Botón arriba a la izquierda del banner de Todo (#btnLangMain). El
  // idioma se guarda en localStorage 'todo_lang' y lo comparten la
  // página principal y las secciones Organigrama, Perfiles e Informes
  // (los iframes leen la misma clave al cargar; al cambiar el idioma
  // aquí, sus marcos se recargan para que lo tomen).
  let uiLang = 'es';
  try { uiLang = localStorage.getItem('todo_lang') === 'en' ? 'en' : 'es'; } catch (e) {}
  const tx = (es, en) => uiLang === 'en' ? en : es;
  const T_MAIN = {
    subtitle: ['Perfiles · Eventos · Publicaciones · Proyectos', 'Profiles · Events · Publications · Projects'],
    pgEmb: ['Embajada de Colombia en Estados Unidos', 'Embassy of Colombia in the United States'],
    pgEmb2: ['Embajada de Colombia en Estados Unidos', 'Embassy of Colombia in the United States'],
    orgEmb: ['Embajada de Colombia en Estados Unidos', 'Embassy of Colombia in the United States'],
    perfH: ['Perfiles', 'Profiles'],
    perfSub: ['Buscar y gestionar perfiles', 'Search and manage profiles'],
    orgH: ['Estados Unidos y Colombia', 'United States and Colombia'],
    orgSub: ['Estados Unidos y Colombia', 'United States and Colombia'],
    tOrgL: ['Estados Unidos y Colombia', 'United States and Colombia'],
    tOrgS: ['Estados Unidos y Colombia', 'United States and Colombia'],
    orgTabUS: ['Estados Unidos', 'United States'],
    orgSubChart: ['Organigrama', 'Org Chart'],
    orgSubCongress: ['Congreso', 'Congress'],
    orgSubSenate: ['Senado', 'Senate'],
    orgSubHouse: ['Cámara de Representantes', 'House of Representatives'],
    houSub: ['432 representantes · 3 vacantes · pasa el cursor o toca un puesto para ver al representante', '432 representatives · 3 vacancies · hover or tap a seat to see the representative'],
    orgSubCOChart: ['Ejecutivo', 'Executive'],
    orgSubCOSenado: ['Senado', 'Senate'],
    orgSubCOCongreso: ['Legislativo', 'Legislative'],
    orgSubCOCamara: ['Cámara de Representantes', 'House of Representatives'],
    orgChoiceHint: ['Escoge un país', 'Choose a country'],
    orgTabCO: ['Colombia', 'Colombia'],
    senSub: ['100 puestos · pasa el cursor o toca un puesto para ver al senador', '100 seats · hover or tap a seat to see the senator'],
    orgCOSub: ['Ministerios y entidades del Gobierno de Colombia', 'Ministries and entities of the Government of Colombia'],
    btnEdif: ['Edificio Colombia, Washington D.C.', 'Colombia Building, Washington D.C.'],
    tPerfL: ['Perfiles', 'Profiles'],
    tPerfS: ['Poder Ejecutivo · Legislativo · Judicial · Think tanks · Academia · Embajada', 'Executive · Legislative · Judicial · Think tanks · Academia · Embassy'],
    tInfL: ['Fact Sheets', 'Fact Sheets'],
    tInfS: ['Informes y análisis', 'Reports and analysis'],
    tEvL: ['Eventos', 'Events'],
    tPubL: ['Publicaciones', 'Publications'],
    tPubS: ['Documentos e informes de la Embajada', 'Embassy documents and reports'],
    tProyL: ['Proyectos', 'Projects'],
    tProyS: ['Envíos de regalos · rutas y viajes', 'Gift deliveries · routes and trips'],
    tAlzL: ['Alianzas', 'Alliances'],
    tAlzS: ['Coaliciones, alianzas y estrategias de Colombia', 'Coalitions, alliances and strategies of Colombia'],
    alzH: ['Alianzas de Colombia', 'Alliances of Colombia'],
    alzEmb: ['Embajada de Colombia en Estados Unidos', 'Embassy of Colombia in the United States'],
    alzSub: ['Tayrona, la estrategia paraguas, y las alianzas que la refuerzan', 'Tayrona, the umbrella strategy, and the alliances that reinforce it'],
    back: ['← Volver a las categorías', '← Back to categories'],
    catExtra: ['Ver Congreso →', 'View Congress →'],
    sub2lab: ['Subgrupo:', 'Subgroup:'],
    mx: ['✕ Cerrar', '✕ Close'],
    mword: ['Descargar en Word', 'Download as Word'],
    mcontact: ['Contacto', 'Contact'],
    madd: ['📁 Agregar a la carpeta', '📁 Add to folder'],
    mback: ['Volver a la lista', 'Back to the list'],
    mshare: ['Compartir / Guardar en el celular', 'Share / Save to phone'],
    sugTitle: ['Sugerencias', 'Suggestions'],
    sugOpt: ['Sugerencias', 'Suggestions'],
    sugLab: ['Ayuda a Juan a mejorar esta página con tus sugerencias.', 'Help Juan improve this page with your suggestions.'],
    sugSend: ['Enviar', 'Send'],
    sugBack: ['Volver', 'Back'],
    sugx: ['✕ Cerrar', '✕ Close'],
    cartHeadT: ['📁 Carpeta de perfiles', '📁 Profile folder'],
    cartGen: ['Generar ▾', 'Generate ▾'],
    cartShare: ['Compartir / Guardar', 'Share / Save'],
    cartClear: ['Vaciar', 'Clear'],
    cartZip: ['📁 Carpeta con los perfiles en Word (ZIP)', '📁 Folder with the profiles in Word (ZIP)'],
    cartXlsx: ['📊 Matriz en Excel (.xlsx)', '📊 Matrix in Excel (.xlsx)'],
    evTitle: ['Crear evento', 'Create event'],
    evInt: ['👥 Invitados del Repositorio', '👥 Repository guests'],
    evExtBtn: ['🌍 Invitados externos', '🌍 External guests'],
    evNameL: ['Nombre del evento *', 'Event name *'],
    evDateL: ['Fecha', 'Date'],
    evPlaceL: ['Lugar', 'Place']
  };
  const T_MAIN_PH = {
    qg: ['Buscar en todos los perfiles: nombre, cargo u organización…', 'Search all profiles: name, position or organization…'],
    q: ['Buscar por nombre, cargo u organización…', 'Search by name, position or organization…'],
    sugText: ['Pega o escribe aquí tu sugerencia, puedes poner lo que sea…', 'Paste or write your suggestion here, anything goes…'],
    evName: ['Ej.: Protegiendo las Américas', 'E.g.: Protecting the Americas'],
    evPlace: ['Ej.: Residencia de la Embajada de Colombia en Washington', 'E.g.: Residence of the Embassy of Colombia in Washington']
  };
  function applyMainLang() {
    document.documentElement.lang = uiLang;
    document.title = uiLang === 'es' ? 'Todo · Embajada de Colombia en Estados Unidos' : 'Todo · Embassy of Colombia in the United States';
    Object.keys(T_MAIN).forEach(id => {
      const el = document.getElementById(id);
      if (el) el.textContent = T_MAIN[id][uiLang === 'en' ? 1 : 0];
    });
    Object.keys(T_MAIN_PH).forEach(id => {
      const el = document.getElementById(id);
      if (el) el.placeholder = T_MAIN_PH[id][uiLang === 'en' ? 1 : 0];
    });
    const bl = $('#btnLangMain');
    if (bl) { bl.classList.toggle('en', uiLang === 'en'); bl.setAttribute('aria-checked', uiLang === 'en' ? 'true' : 'false'); }
    const bp = $('#btnPriv');
    if (bp) { bp.title = tx('Iniciar sesión', 'Sign in'); bp.setAttribute('aria-label', tx('Iniciar sesión', 'Sign in')); }
    const fl = $('#footlogo');
    if (fl) fl.alt = tx('Embajada de Colombia en Estados Unidos', 'Embassy of Colombia in the United States');
    // Interruptor Hoy/Desde el 3 ene 2027: siempre en el idioma del botón
    // principal, también al cargar y al alternar ES/EN sin repintar cámara
    // (15 dic 2026, orden de Juan Pablo).
    document.querySelectorAll('[data-congmode]').forEach(b => {
      b.textContent = b.dataset.congmode === 'hoy' ? tx('Hoy', 'Today')
        : tx('Desde el 3 de enero de 2027', 'From January 3, 2027');
    });
    const cmLang = document.getElementById('orgCongModes');
    if (cmLang) cmLang.setAttribute('aria-label', tx('Periodo del Congreso', 'Congress term'));
  }

  // ---------- Membrete de la Embajada ----------
  if (typeof LOGO_EMB !== 'undefined') {
    $('#footlogo').src = LOGO_EMB;
    $('#wm').src = (typeof LOGO_WM !== 'undefined' && LOGO_WM) ? LOGO_WM : LOGO_EMB;
  }

  // ---------- Puerta de acceso: registro con nombre y correo ----------
  // ---------- Registro de visitantes (nombre y correo) ----------
  function leerRegistro() {
    try {
      const v = localStorage.getItem('orgs_visitante') || '';
      if (!v) return null;
      if (v.charAt(0) === '{') { const o = JSON.parse(v); return { n: o.n || '', e: o.e || '' }; }
      return { n: v, e: '' };
    } catch (e) { return null; }
  }
  // Avisa a Juan Pablo por correo (FormSubmit) cuando alguien se registra
  // por primera vez en un dispositivo. El propietario no se reporta.
  // Modo de verificación: las pruebas con ?verificacion=1 (o con el
  // registro «Verificación Prueba») no envían avisos por FormSubmit.
  function esVerificacion(nombre) {
    try {
      const q = new URLSearchParams(location.search);
      if (q.has('verificacion')) { sessionStorage.setItem('orgs_verificacion_v1', '1'); return true; }
      if (sessionStorage.getItem('orgs_verificacion_v1') === '1') return true;
    } catch (e) {}
    const n = String(nombre || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').trim().toLowerCase().replace(/\s+/g, ' ');
    return n === 'verificacion prueba';
  }
  function reportarRegistro(nombre, correo, sitio) {
    try {
      if (localStorage.getItem('orgs_owner_v1') === '1' || esVerificacion(nombre)) return;
      fetch('https://formsubmit.co/ajax/juan.bogotag@gmail.com', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify({
          name: nombre, email: correo, pagina: sitio,
          _subject: 'Registro de visitante — ' + sitio,
          _template: 'table', _captcha: 'false'
        })
      }).catch(() => {});
    } catch (e) {}
  }


  // Avisa a Juan Pablo por correo (FormSubmit) cuando una persona ya
  // registrada vuelve a entrar. Asunto distinto al del registro, para que
  // el filtro de Gmail lo lleve a la etiqueta «Ingresos». El propietario
  // no se reporta. No bloquea la entrada si falla la red.
  function reportarIngreso(nombre, correo, sitio) {
    try {
      if (localStorage.getItem('orgs_owner_v1') === '1' || esVerificacion(nombre)) return;
      fetch('https://formsubmit.co/ajax/juan.bogotag@gmail.com', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify({
          name: nombre, email: correo, pagina: sitio,
          _subject: 'Ingreso de visitante — ' + sitio,
          _template: 'table', _captcha: 'false'
        })
      }).catch(() => {});
    } catch (e) {}
  }
  (function gate() {
    const g = $('#gate'), inp = $('#gname'), eml = $('#gemail'), btn = $('#gbtn');
    if (!g || !inp || !btn) return;
    // A quien ya se registró en este navegador no se le vuelve a pedir el
    // registro; en modo incógnito no queda registro y la puerta sí aparece.
    try {
      let reg = leerRegistro();
      if (!reg) {
        const av = JSON.parse(localStorage.getItem('orgs_visitas_v1') || '[]');
        for (let i = av.length - 1; i >= 0; i--) if (av[i] && av[i].nombre) { reg = { n: av[i].nombre, e: av[i].correo || '' }; break; }
        if (reg) localStorage.setItem('orgs_visitante', JSON.stringify(reg));
      }
      if (reg && reg.n) { reportarIngreso(reg.n, reg.e, 'Repositorio'); return; }
    } catch (e) {}
    g.hidden = false;
    document.body.style.overflow = 'hidden';
    const correoOk = v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
    const chk = () => { btn.disabled = !(inp.value.trim().length >= 2 && (!eml || correoOk(eml.value.trim()))); };
    inp.addEventListener('input', chk);
    if (eml) eml.addEventListener('input', chk);
    chk();
    const go = () => {
      const nombre = inp.value.trim();
      const correo = eml ? eml.value.trim() : '';
      if (nombre.length < 2 || (eml && !correoOk(correo))) return;
      try { localStorage.setItem('orgs_visitante', JSON.stringify({ n: nombre, e: correo })); } catch (e) {}
      try {
        const ua = navigator.userAgent || '';
        const br = /Edg\//.test(ua) ? 'Edge' : /SamsungBrowser/.test(ua) ? 'Samsung Internet' : /OPR\/|Opera/.test(ua) ? 'Opera' : /Chrome\//.test(ua) ? 'Chrome' : /Firefox\//.test(ua) ? 'Firefox' : /Safari\//.test(ua) ? 'Safari' : 'Otro navegador';
        const os = /Android/.test(ua) ? 'Android' : /iPhone|iPad|iPod/.test(ua) ? 'iOS' : /Windows/.test(ua) ? 'Windows' : /Mac OS X|Macintosh/.test(ua) ? 'macOS' : /Linux/.test(ua) ? 'Linux' : 'Otro sistema';
        const tipo = /iPad|Tablet/.test(ua) ? 'Tableta' : /Mobi|Android|iPhone|iPod/.test(ua) ? 'Celular' : 'Computador';
        let a = [];
        try { a = JSON.parse(localStorage.getItem('orgs_visitas_v1')) || []; } catch (e) { a = []; }
        const now = new Date(), p = n => String(n).padStart(2, '0');
        a.push({
          dia: now.getFullYear() + '-' + p(now.getMonth() + 1) + '-' + p(now.getDate()),
          hora: p(now.getHours()) + ':' + p(now.getMinutes()) + ':' + p(now.getSeconds()),
          dispositivo: tipo + ' · ' + os, navegador: br, nombre: nombre, correo: correo, sitio: 'Repositorio'
        });
        if (a.length > 500) a = a.slice(-500);
        localStorage.setItem('orgs_visitas_v1', JSON.stringify(a));
      } catch (e) {}
      reportarRegistro(nombre, correo, 'Repositorio');
      g.hidden = true;
      document.body.style.overflow = '';
    };
    btn.addEventListener('click', go);
    inp.addEventListener('keydown', e => { if (e.key === 'Enter') go(); });
    if (eml) eml.addEventListener('keydown', e => { if (e.key === 'Enter') go(); });
    setTimeout(() => { try { inp.focus(); } catch (e) {} }, 60);
  })();

  // ---------- Armar la base de personas ----------
  const SD = seed();
  const nodeByKey = {}, nodeById = {}, treeById = {};
  SD.nodes.forEach(n => { nodeByKey[n.t + '|' + n.id] = n; if (!nodeById[n.id]) nodeById[n.id] = n; });
  SD.trees.forEach(t => { treeById[t.id] = t; });
  const treeOrder = {}; SD.trees.forEach((t, i) => { treeOrder[t.id] = i; });

  // Cargos en español para la lista, la vista previa y la descarga en
  // Word. La base guarda la mayoría de cargos en inglés (title); sin esta
  // tabla, la versión en español mostraba el cargo en inglés.
  const TITLE_ES = {
    "AUKUS Senior Advisor": "Asesor principal de AUKUS",
    "Account Executive": "Ejecutivo de cuentas",
    "Acting Assistant Director, Threat Investigations and Analysis Directorate": "Director adjunto encargado de la Dirección de Investigaciones y Análisis de Amenazas",
    "Acting Assistant Director, Training Directorate": "Director adjunto encargado de la Dirección de Capacitación",
    "Acting Deputy Attorney General": "Fiscal general adjunto encargado",
    "Acting Deputy Coordinator": "Coordinador adjunto encargado",
    "Acting Executive Director": "Director ejecutivo encargado",
    "Acting Principal Deputy Coordinator and Deputy Coordinator for Homeland Security, Screening, and Terrorist Designations": "Coordinador adjunto principal encargado y coordinador adjunto para Seguridad Nacional, Verificación y Designaciones Terroristas",
    "Acting Secretary": "Secretario encargado",
    "Administrator": "Administrador",
    "Air Attaché": "Agregado aéreo",
    "Ambassador, U.S. Mission to the Organization of American States (USOAS)": "Embajador, Misión de los Estados Unidos ante la Organización de los Estados Americanos (USOAS)",
    "Americas and Counternarcotics Mission Center": "Centro de Misión para las Américas y la Lucha contra los Narcóticos",
    "Andean Region Division": "División de la Región Andina",
    "Assistant Secretary": "Secretario adjunto",
    "Assistant Secretary for International Affairs": "Secretario adjunto de Asuntos Internacionales",
    "Assistant Secretary for Political-Military Affairs": "Secretario adjunto de Asuntos Político-Militares",
    "Assistant Secretary of State": "Secretario adjunto de Estado",
    "Assistant Secretary of War for Cyber Policy and Principal Cyber Advisor to the Secretary of War": "Secretario adjunto de Guerra para Política Cibernética y asesor principal en materia cibernética del secretario de Guerra",
    "Assistant Secretary of War for Homeland Defense and Americas Security Affairs": "Secretario adjunto de Guerra para la Defensa Nacional y los Asuntos de Seguridad de las Américas",
    "Assistant Secretary of War for Special Operations and Low-Intensity Conflict": "Secretario adjunto de Guerra para Operaciones Especiales y Conflictos de Baja Intensidad",
    "Assistant to the President and Deputy Chief of Staff for Policy": "Asistente del presidente y jefe de gabinete adjunto para Políticas",
    "Associate Administrator (Chief Operating Officer)": "Administrador asociado (director de operaciones)",
    "Associate Attorney": "Abogado asociado",
    "Associate Attorney General": "Fiscal general asociado",
    "Associate Director for South America": "Director asociado para América del Sur",
    "Associate Professor of Political Science": "Profesor asociado de Ciencia Política",
    "Attaché Liaison Officer for the Western Hemispher": "Oficial de enlace agregado para el hemisferio occidental",
    "Attorney General": "Fiscal general",
    "Bogotá, Colombia – DEA office": "Bogotá, Colombia, oficina de la DEA",
    "Branch Head": "Jefe de rama",
    "Cartagena, Colombia – DEA office": "Cartagena, Colombia, oficina de la DEA",
    "Chairman": "Presidente",
    "Chief": "Jefe",
    "Chief Domestic Correspondent and Anchor at CNN": "Corresponsal nacional principal y presentador de CNN",
    "Chief Master Sergeant": "Sargento mayor jefe",
    "Chief Operating Officer": "Director de operaciones",
    "Chief of Intelligence": "Jefe de Inteligencia",
    "Chief of Operations": "Jefe de Operaciones",
    "Chief of Staff": "Jefe de gabinete",
    "Chief of Staff and Senior Counselor to the Under Secretary of War for Policy": "Jefe de gabinete y consejero principal del subsecretario de Guerra para Políticas",
    "Chief of Staff to the Vice President": "Jefe de gabinete del vicepresidente",
    "Chief – Colombia Unit": "Jefe de la Unidad Colombia",
    "Codirector Adjunto (Deputy Director)": "Codirector adjunto",
    "Colombia Program Officer": "Oficial del Programa Colombia",
    "Colombia Team": "Equipo Colombia",
    "Colombia Team Lead": "Líder del Equipo Colombia",
    "Colombian Liaison": "Enlace colombiano",
    "Command Senior Enlisted Leader": "Líder superior de suboficiales del comando",
    "Commander General of the Military Forces of Colombia": "Comandante general de las Fuerzas Militares de Colombia",
    "Coordinator and Ambassador-at-Large for Counterterrorism": "Coordinador y embajador en misión especial para la lucha contra el terrorismo",
    "Country Director": "Director de país",
    "Defense Attaché": "Agregado de defensa",
    "Democratic Staff Director and Clerk": "Director de personal demócrata y secretario",
    "Deputy": "Adjunto",
    "Deputy Assistant Secretary": "Subsecretario adjunto",
    "Deputy Assistant Secretary and Assistant Director of the Diplomatic Security Service for Countermeasures": "Subsecretario adjunto y director adjunto del Servicio de Seguridad Diplomática para Contramedidas",
    "Deputy Assistant Secretary and Assistant Director of the Diplomatic Security Service for Cyber & Technology Security": "Subsecretario adjunto y director adjunto del Servicio de Seguridad Diplomática para Seguridad Cibernética y Tecnológica",
    "Deputy Assistant Secretary and Assistant Director of the Diplomatic Security Service for Domestic Operations": "Subsecretario adjunto y director adjunto del Servicio de Seguridad Diplomática para Operaciones Nacionales",
    "Deputy Assistant Secretary and Assistant Director of the Diplomatic Security Service for High Threat Programs and International Programs Directorates": "Subsecretario adjunto y director adjunto del Servicio de Seguridad Diplomática para las direcciones de Programas de Alta Amenaza y Programas Internacionales",
    "Deputy Assistant Secretary for Caribbean Affairs and Public Diplomacy": "Subsecretario adjunto para Asuntos del Caribe y Diplomacia Pública",
    "Deputy Assistant Secretary for Central America and Migration Affairs": "Subsecretario adjunto para América Central y Asuntos Migratorios",
    "Deputy Assistant Secretary for North America": "Subsecretario adjunto para América del Norte",
    "Deputy Assistant Secretary for Nuclear Affairs": "Subsecretario adjunto para Asuntos Nucleares",
    "Deputy Assistant Secretary for Programs and Operations": "Subsecretario adjunto para Programas y Operaciones",
    "Deputy Assistant Secretary for Regional Security": "Subsecretario adjunto para Seguridad Regional",
    "Deputy Assistant Secretary for Regional Security Affairs": "Subsecretario adjunto para Asuntos de Seguridad Regional",
    "Deputy Assistant Secretary for South America": "Subsecretario adjunto para América del Sur",
    "Deputy Assistant Secretary for the Offices of Economic Policy and Summit Coordination, Policy and Program Coordination, and Foreign Assistance": "Subsecretario adjunto para las oficinas de Política Económica y Coordinación de Cumbres, Coordinación de Políticas y Programas, y Asistencia Exterior",
    "Deputy Assistant Secretary of War for Americas Security Affairs": "Subsecretario adjunto de Guerra para Asuntos de Seguridad de las Américas",
    "Deputy Assistant Secretary of War for Counternarcotics and Global Threats": "Subsecretario adjunto de Guerra para la Lucha contra los Narcóticos y las Amenazas Globales",
    "Deputy Assistant Secretary of War for Irregular Warfare and Counterterrorism": "Subsecretario adjunto de Guerra para Guerra Irregular y Lucha contra el Terrorismo",
    "Deputy Assistant Secretary of War for Security Cooperation": "Subsecretario adjunto de Guerra para Cooperación en Seguridad",
    "Deputy Assistant to the President and Chief Policy Strategist": "Asistente adjunto del presidente y estratega principal de políticas",
    "Deputy Chairman": "Vicepresidente",
    "Deputy Coordinator for Programs and Military Coordination": "Coordinador adjunto para Programas y Coordinación Militar",
    "Deputy Director": "Director adjunto",
    "Deputy Director for Colombia": "Director adjunto para Colombia",
    "Deputy Director for Commonwealth Integration": "Director adjunto para Integración del Commonwealth",
    "Deputy Director for Global Integration": "Director adjunto para Integración Global",
    "Deputy Director of International Operations, HSI": "Director adjunto de Operaciones Internacionales de HSI",
    "Deputy Director of the CIA (DD/CIA)": "Director adjunto de la CIA (DD/CIA)",
    "Deputy Legislative Assistant": "Asistente legislativo adjunto",
    "Deputy Secretary": "Secretario adjunto",
    "Deputy Secretary of State": "Secretario de Estado adjunto",
    "Deputy Under Secretary of War (PTDO)": "Subsecretario adjunto de Guerra (PTDO)",
    "Deputy Under Secretary of the Air Force, International Affairs": "Subsecretario adjunto de la Fuerza Aérea para Asuntos Internacionales",
    "Desk Officer – Colombia": "Oficial encargado de Colombia",
    "Director": "Director",
    "Director (DNI)": "Director (DNI)",
    "Director General of the Global Cooperation Foundation": "Director general de la Global Cooperation Foundation",
    "Director General of the National Police of Colombia": "Director general de la Policía Nacional de Colombia",
    "Director for C4/Cyber and Chief Information Officer (CIO), J-6": "Director de C4/Cibernética y director de información (CIO), J-6",
    "Director for Colombia": "Director para Colombia",
    "Director for Joint Force Development-Integration, J7": "Director de Desarrollo e Integración de la Fuerza Conjunta, J7",
    "Director of Communications and Public Affairs": "Director de Comunicaciones y Asuntos Públicos",
    "Director of Federal and Diplomatic Affairs": "Director de Asuntos Federales y Diplomáticos",
    "Director of International Government Relations": "Director de Relaciones Gubernamentales Internacionales",
    "Director of the CIA (D/CIA)": "Director de la CIA (D/CIA)",
    "Director, Defense Intelligence Agency": "Director de la Agencia de Inteligencia de Defensa",
    "Director, U.S. Immigration and Customs Enforcement": "Director del Servicio de Inmigración y Control de Aduanas de los Estados Unidos",
    "Executive Assistant": "Asistente ejecutivo",
    "Executive Director (EXDIR)": "Director ejecutivo (EXDIR)",
    "Executive Director of Federal Affairs": "Director ejecutivo de Asuntos Federales",
    "Executive Director of The Vandenberg Coalition": "Director ejecutivo de The Vandenberg Coalition",
    "Executive Director of the Ideas for Peace Foundation (FIP)": "Director ejecutivo de la Fundación Ideas para la Paz (FIP)",
    "Executive Director to the Deputy Under Secretary of the Air Force for International Affairs": "Director ejecutivo del subsecretario adjunto de la Fuerza Aérea para Asuntos Internacionales",
    "Extradition Specialist": "Especialista en extradición",
    "Foreign Affairs Officer": "Oficial de asuntos exteriores",
    "Foreign Military Support Specialist": "Especialista en apoyo militar exterior",
    "Former Director of the Private Lands Program at Defenders of Wildlife": "Exdirector del Programa de Tierras Privadas de Defenders of Wildlife",
    "Former Professional Staff Member": "Exmiembro del personal profesional",
    "Former congressman, diplomat, peace negotiator and minister": "Excongresista, diplomático, negociador de paz y ministro",
    "General Counsel": "Asesor jurídico general",
    "Global Government Affairs": "Asuntos Gubernamentales Globales",
    "Head of Government Policy & Advocacy, Americas": "Jefe de Política Gubernamental y Promoción para las Américas",
    "Homeland Security Investigations (HSI)": "Investigaciones de Seguridad Nacional (HSI)",
    "Human Rights Defender": "Defensor de derechos humanos",
    "International Affairs Specialist": "Especialista en asuntos internacionales",
    "International Trade Analyst": "Analista de comercio internacional",
    "J1 Manpower and Personnel": "J1, Personal y Recursos Humanos",
    "J2 Joint Staff Intelligence": "J2, Inteligencia del Estado Mayor Conjunto",
    "J3 Operations": "J3, Operaciones",
    "J4 Logistics": "J4, Logística",
    "J5 Strategy, Plans and Policy*": "J5, Estrategia, Planes y Políticas*",
    "J8 Force Structure, Resources & Assessment": "J8, Estructura de la Fuerza, Recursos y Evaluación",
    "Latin American Regional Advisor": "Asesor regional para América Latina",
    "Legislative Counsel": "Asesor jurídico legislativo",
    "Legislative Director": "Director legislativo",
    "Military and Mobilization Assistant to the Director": "Asistente militar y de movilización del director",
    "Minister of Defense of Colombia": "Ministro de Defensa de Colombia",
    "Minister of Foreign Affairs of Colombia": "Ministro de Relaciones Exteriores de Colombia",
    "National Security Adviser": "Asesor de seguridad nacional",
    "Naval Attaché": "Agregado naval",
    "ODNI Official": "Funcionario de la ODNI",
    "OMS Staff Assistant": "Asistente de personal de OMS",
    "Office of Naval Operations": "Oficina de Operaciones Navales",
    "Partner": "Socio",
    "Partner and Head of International Policy and Trade Practice": "Socio y jefe de la práctica de Política Internacional y Comercio",
    "Performing the Duties of Deputy Under Secretary of War for Acquisition & Sustainment": "Encargado de las funciones de subsecretario adjunto de Guerra para Adquisiciones y Sostenimiento",
    "Policy Adviser": "Asesor de políticas",
    "Policy Analyst": "Analista de políticas",
    "President of the Colombian Association of Retired Officers (ACORE)": "Presidente de la Asociación Colombiana de Oficiales en Retiro (ACORE)",
    "President of the Pacific Pension & Investment Institute": "Presidente del Pacific Pension & Investment Institute",
    "President of the United States": "Presidente de los Estados Unidos",
    "Principal Deputy Administrator": "Administrador adjunto principal",
    "Principal Deputy Assistant Secretary": "Subsecretario adjunto principal",
    "Principal Deputy Assistant Secretary and Director of the Diplomatic Security Service (DSS)": "Subsecretario adjunto principal y director del Servicio de Seguridad Diplomática (DSS)",
    "Principal Deputy Assistant Secretary of State (Acting), Bureau of Political-Military Affairs; Deputy Assistant Secretary for Defense Trade Controls": "Subsecretario adjunto principal de Estado encargado, Oficina de Asuntos Político-Militares; subsecretario adjunto para Controles del Comercio de Defensa",
    "Principal Deputy Assistant Secretary of War for Cyber Policy": "Subsecretario adjunto principal de Guerra para Política Cibernética",
    "Principal Deputy DNI": "Director adjunto principal de Inteligencia Nacional",
    "Principal, Global Government Affairs": "Director, Asuntos Gubernamentales Globales",
    "Professional Staff Member": "Miembro del personal profesional",
    "Program Analyst": "Analista de programas",
    "Public Policy Director": "Director de políticas públicas",
    "Regional Advisor for Latin America": "Asesor regional para América Latina",
    "Regional Affairs Specialist (Andes)": "Especialista en asuntos regionales (Andes)",
    "Secretary": "Secretario",
    "Secretary of State": "Secretario de Estado",
    "Senior Advisor and Ambassador for the Shield of the Americas": "Asesor principal y embajador para el Escudo de las Américas",
    "Senior Advisor for Western Hemisphere Affairs": "Asesor principal para Asuntos del Hemisferio Occidental",
    "Senior Advisor, Western Hemisphere Affairs": "Asesor principal para Asuntos del Hemisferio Occidental",
    "Senior Coordinator for the Security Infrastructure Directorate": "Coordinador principal de la Dirección de Infraestructura de Seguridad",
    "Senior Executive Administrative Assistant": "Asistente administrativo ejecutivo principal",
    "Senior Manager for Global Strategic Initiatives": "Gerente principal de Iniciativas Estratégicas Globales",
    "Senior Official Performing the Duties of the Director": "Funcionario principal encargado de las funciones de director",
    "Senior Policy Advisor": "Asesor principal de políticas",
    "Senior Policy Analyst": "Analista principal de políticas",
    "Senior Trial Attorney": "Abogado litigante principal",
    "Senior Vice President & General Manager, Frozen Handhelds & Spreads": "Vicepresidente principal y gerente general de Frozen Handhelds & Spreads",
    "Sergeant Major of the Army": "Sargento mayor del Ejército",
    "Southern Command (Commander)": "Comando Sur (comandante)",
    "Special Assistant": "Asistente especial",
    "Special Envoy for the Shield of the Americas": "Enviado especial para el Escudo de las Américas",
    "Student Intern": "Pasante estudiantil",
    "Subcommittee Clerk": "Secretario de subcomité",
    "Supervisory International Trade Specialist": "Especialista supervisor de comercio internacional",
    "Supervisory Special Agent": "Agente especial supervisor",
    "Trial Attorney": "Abogado litigante",
    "U.S. Ambassador to the Organization for the Prohibition of Chemical Weapons": "Embajador de los Estados Unidos ante la Organización para la Prohibición de las Armas Químicas",
    "U.S. Ambassador to the Republic of Equatorial Guinea": "Embajador de los Estados Unidos ante la República de Guinea Ecuatorial",
    "U.S. Permanent Representative to the Conference on Disarmament": "Representante permanente de los Estados Unidos ante la Conferencia de Desarme",
    "U.S. Representative": "Representante de los Estados Unidos",
    "U.S. Senator": "Senador de los Estados Unidos",
    "Under Secretary": "Subsecretario",
    "Under Secretary for Arms Control and International Security (T)": "Subsecretario para Control de Armamentos y Seguridad Internacional (T)",
    "Under Secretary for Political Affairs (P)": "Subsecretario para Asuntos Políticos (P)",
    "Under Secretary of War for Policy": "Subsecretario de Guerra para Políticas",
    "Under Secretary, Office of Strategy, Policy, and Plans": "Subsecretario, Oficina de Estrategia, Políticas y Planes",
    "Unit Chief, Americas Unit": "Jefe de la Unidad de las Américas",
    "Vice Chief of Staff": "Subjefe de Estado Mayor",
    "Vice Minister of Criminal Policy and Restorative Justice": "Viceministro de Política Criminal y Justicia Restaurativa",
    "Vice Minister of Defense of Colombia": "Viceministro de Defensa de Colombia",
    "Vice Minister of Veterans and the GSED": "Viceministro de Veteranos y del GSED",
    "Vice President of Global Affairs": "Vicepresidente de Asuntos Globales",
    "Western Hemisphere /Colombia": "Hemisferio occidental/Colombia",
    "Western Hemisphere and Europe Desk Officer": "Oficial encargado del hemisferio occidental y Europa"
  };
  const titleEsText = t => TITLE_ES[t] || t || '';
  const titleFor = (p, lang) => lang === 'es' ? (p.title_es || titleEsText(p.title)) : (p.title_en || p.title || '');

  function parentLabel(n) {
    let p = null;
    if (n.p) p = nodeByKey[n.t + '|' + n.p] || nodeById[n.p];
    if (!p) {
      const lk = (treeById[n.t] || {}).link;
      if (lk) p = nodeById[lk];
    }
    return p ? (p.name + (p.title ? ' — ' + titleEsText(p.title) : '')) : '';
  }

  const PEOPLE = [];
  SD.nodes.forEach(n => PEOPLE.push({
    cat: 'ejecutivo', key: 'ej|' + n.t + '|' + n.id, orgId: n.t,
    name: n.name, title: n.title || '', title_en: n.title || '',
    org: (treeById[n.t] || {}).name || n.t, dep: parentLabel(n),
    es: n.es || '', en: n.en || '',
    photo: (typeof PH !== 'undefined' && PH[n.id]) || '', ord: treeOrder[n.t] || 0,
    // Visible si tiene nombre de persona, foto o perfil; los cargos sin titular
    // (nombre vacío, sin foto y sin perfil) no se muestran, pero el dato se conserva.
    visible: !!(n.name || n.es || n.en || (typeof PH !== 'undefined' && PH[n.id]))
  }));
  (typeof PERFILES_CT !== 'undefined' ? PERFILES_CT : []).forEach(p => PEOPLE.push({
    cat: 'centros', key: 'ct|' + p.id, orgId: p.org,
    name: p.name, title: p.cargo_es, title_en: p.cargo_en,
    org: p.org, dep: '',
    es: p.es || '', en: p.en || '',
    photo: (typeof PHCT !== 'undefined' && PHCT[p.id]) || '', ord: 0, visible: true
  }));
  (typeof PERFILES_EX !== 'undefined' ? PERFILES_EX : []).forEach(p => PEOPLE.push({
    cat: p.cat || 'ejecutivo', key: 'ex|' + p.id, orgId: p.orgId,
    name: p.name, title: p.title, title_en: p.title_en || p.title,
    org: p.org, dep: p.dep || '',
    es: p.es || '', en: p.en || '',
    photo: p.photo || '', ord: p.ord || treeOrder[p.orgId] || 0, visible: true,
    fn: p.fn || '', ln: p.ln || ''
  }));
  (typeof FICHAS_EX !== 'undefined' ? FICHAS_EX : []).forEach(p => PEOPLE.push({
    cat: p.cat, key: 'ex|' + p.id, orgId: p.orgId,
    name: p.name, title: p.title || '', title_en: p.title_en || p.title || '',
    org: p.org, dep: p.dep || '',
    es: '', en: '', photo: '', ord: p.ord || treeOrder[p.orgId] || 0, visible: true,
    fn: p.fn || '', ln: p.ln || ''
  }));

  // Expuesto para js/importar-invitados.js (modo selección ?importar=<evento>).
  window.__PEOPLE = PEOPLE;

  // Subgrupos de segundo nivel: árboles que cuelgan de un nodo de otro árbol
  // (p. ej., Department of War -> Army, Air Force, Navy, JCS, DIA, Policy)
  const CHILDREN = {};
  SD.trees.forEach(t => {
    if (t.link) {
      const parent = nodeById[t.link];
      if (parent) (CHILDREN[parent.t] = CHILDREN[parent.t] || []).push(t.id);
    }
  });

  const CATS = [
    { id: 'ejecutivo', label: 'Poder Ejecutivo', label_en: 'Executive Branch' },
    { id: 'legislativo', label: 'Poder Legislativo', label_en: 'Legislative Branch' },
    { id: 'judicial', label: 'Poder Judicial', label_en: 'Judicial Branch' },
    { id: 'centros', label: 'Centros de pensamiento', label_en: 'Think Tanks' },
    { id: 'academia', label: 'Academia y universidades', label_en: 'Academia and Universities' },
    { id: 'embajada', label: 'Edificio Colombia', label_en: 'Colombia Building' },
    { id: 'procolombia', label: 'ProColombia', label_en: 'ProColombia' },
    { id: 'consulado', label: 'Consulado', label_en: 'Consulate' },
    { id: 'mincomercio', label: 'Ministerio de Comercio, Industria y Turismo', label_en: 'Ministry of Commerce, Industry and Tourism' },
    { id: 'otros', label: 'Otros', label_en: 'Others' }
  ];
  const catName = c => uiLang === 'en' ? (c.label_en || c.label) : c.label;
  const inCat = id => PEOPLE.filter(p => p.cat === id && p.visible);
  // Familia Edificio Colombia (3 dic 2026, órdenes de Juan): ProColombia,
  // Consulado y MinComercio no son tarjetas de la portada de Perfiles;
  // viven dentro de la vista de Edificio Colombia, organizados por pisos
  // (renderPisos) según el edificio: 1er–2do Consulado, 3er–4to Embajada,
  // 5to ProColombia y MinCIT, 6to Agregados, 7mo Misión Permanente ante
  // la OEA. Los agregados son las fichas con «Agregad» en el cargo y org
  // Embajada de Colombia (Defensa, Militar, Naval, Aéreo, Policía y sus
  // secretarios/adjuntos); los agregados «ante la OEA» se quedan en el
  // 7mo piso, dentro de la Misión Permanente ante la OEA.
  const SUB_EDIF = ['embajada', 'procolombia', 'consulado', 'mincomercio'];
  const PISOS_EDIF = [
    { id: 'piso7', piso: '7mo piso', piso_en: '7th floor', name: 'Misión Permanente ante la OEA', name_en: 'Permanent Mission to the OAS', cats: ['embajada'], org: 'Misión de Colombia ante la OEA' },
    { id: 'piso6', piso: '6to piso', piso_en: '6th floor', name: 'Agregados', name_en: 'Attachés', cats: ['embajada'], org: 'Embajada de Colombia', titleHas: 'agregad' },
    { id: 'piso5', piso: '5to piso', piso_en: '5th floor', name: 'ProColombia y MinCIT', name_en: 'ProColombia and MinCIT', cats: ['procolombia', 'mincomercio'] },
    { id: 'piso4', piso: '4to piso', piso_en: '4th floor', name: 'Embajada', name_en: 'Embassy', cats: ['embajada'], org: 'Embajada de Colombia', explicit: true },
    { id: 'piso34', piso: '3er y 4to piso', piso_en: '3rd and 4th floor', name: 'Embajada', name_en: 'Embassy', cats: ['embajada'], org: 'Embajada de Colombia', titleNot: 'agregad' },
    { id: 'piso12', piso: '1er y 2do piso', piso_en: '1st and 2nd floor', name: 'Consulado', name_en: 'Consulate', cats: ['consulado'] }
  ];
  let curPiso = null;
  // 20 nov 2026 (orden de Juan): el conteo de perfiles NO va en el
  // encabezado de la página; vive dentro del panel desplegado de Perfiles
  // (#perfilesCount), así que solo se ve con el panel abierto.
  const pc = $('#perfilesCount');
  if (pc) pc.textContent = tx('Base de datos de perfiles · ', 'Profile database · ') + PEOPLE.filter(p => p.visible).length + tx(' personas', ' people');

  // ---------- Utilidades de texto ----------
  function firstPara(text) {
    if (!text) return '';
    const blocks = text.split(/\n\s*\n/).map(s => s.trim()).filter(Boolean);
    let p = blocks[0] || text.trim();
    const w = p.split(/\s+/);
    if (w.length > 60) p = w.slice(0, 60).join(' ') + '…';
    return p;
  }
  function paras(text, max) {
    max = max || 100;
    if (!text) return [];
    const min = 45;
    const words = s => s.split(/\s+/).filter(Boolean).length;
    const out = [];
    text.split(/\n\s*\n/).map(s => s.trim()).filter(Boolean).forEach(block => {
      const total = words(block);
      if (total <= max) { out.push(block); return; }
      const protectedBlock = block.replace(/(\d)\.(\d)/g, '$1\u0001$2');
      const sentences = (protectedBlock.match(/[^.!?…]+[.!?…]+["»”']?|\S[^.!?…]*$/g) || [protectedBlock])
        .map(s => s.trim().replace(/\u0001/g, '.')).filter(Boolean);
      const counts = sentences.map(words);
      const chunks = Math.ceil(total / max);
      const target = total / chunks;
      const prefix = [0];
      counts.forEach(n => prefix.push(prefix[prefix.length - 1] + n));
      // Rebalancea las oraciones: ningún párrafo visible baja de 45
      // palabras y ninguno supera el máximo, siempre que las oraciones
      // del bloque permitan esa partición.
      const memo = new Map();
      const solve = (i, left) => {
        const key = i + '|' + left;
        if (memo.has(key)) return memo.get(key);
        let best = null;
        if (left === 1) {
          const n = prefix[sentences.length] - prefix[i];
          const cost = (n > max ? 100000 + (n - max) * 1000 : 0)
            + (n < min ? 100000 + (min - n) * 1000 : 0)
            + Math.pow(n - target, 2);
          best = { cost, cuts: [sentences.length] };
        } else {
          for (let j = i + 1; j <= sentences.length - left + 1; j++) {
            const n = prefix[j] - prefix[i];
            const rest = solve(j, left - 1);
            if (!rest) continue;
            const cost = (n > max ? 100000 + (n - max) * 1000 : 0)
              + (n < min ? 100000 + (min - n) * 1000 : 0)
              + Math.pow(n - target, 2) + rest.cost;
            if (!best || cost < best.cost) best = { cost, cuts: [j].concat(rest.cuts) };
          }
        }
        memo.set(key, best);
        return best;
      };
      const plan = solve(0, chunks);
      if (!plan) { out.push(block); return; }
      let start = 0;
      plan.cuts.forEach(end => {
        out.push(sentences.slice(start, end).join(' '));
        start = end;
      });
    });
    return out;
  }
  const initials = name => name.split(/\s+/).filter(Boolean).slice(0, 2).map(w => w[0]).join('').toUpperCase();
  // Congresistas: el encabezado es nombre + indicativo + cargo genérico.
  // La organización («United States Senate/House of Representatives»)
  // es redundante y no se muestra en lista, vista previa ni Word.
  const isCongress = p => /^U\.S\. (Senator|Representative)$/.test(p.title || '');

  // ---------- Portada: categorías en dos columnas ----------
  function catCard(c) {
    const n = c.id === 'embajada'
      ? SUB_EDIF.reduce((a, id) => a + inCat(id).length, 0)
      : inCat(c.id).length;
    // Poder Legislativo: desde que hay perfiles de staffers (17 nov 2026), la
    // tarjeta abre la lista de la categoría; la página del Congreso queda
    // enlazada dentro de la vista y en el botón del encabezado.
    const sub = (c.id === 'legislativo' && !n) ? tx('Ir a la página del Congreso', 'Go to the Congress page')
      : (n ? n + (n === 1 ? tx(' perfil', ' profile') : tx(' perfiles', ' profiles')) : tx('Todavía sin perfiles', 'No profiles yet'));
    return '<button type="button" class="cat" data-cat="' + c.id + '">' +
      '<span class="cl">' + esc(catName(c)) + '</span>' +
      '<span class="cn">' + sub + '</span></button>';
  }
  function renderCats() {
    const left = ['ejecutivo', 'legislativo', 'judicial'];
    const right = ['centros', 'academia', 'embajada'];
    const byId = {}; CATS.forEach(c => { byId[c.id] = c; });
    $('#colL').innerHTML = left.map(id => catCard(byId[id])).join('');
    $('#colR').innerHTML = right.map(id => catCard(byId[id])).join('');
    $('#colB').innerHTML = catCard(byId['otros']);
    document.querySelectorAll('.cat').forEach(b => b.addEventListener('click', () => {
      if (b.dataset.cat === 'legislativo' && inCat('legislativo').length === 0) { window.location.href = 'congreso.html'; return; }
      openCat(b.dataset.cat);
    }));
  }

  // ---------- Lista por categoría ----------
  let curCat = null;
  function openCat(id, keepPiso) {
    // En la familia Edificio Colombia la vista es única (título
    // «Edificio Colombia»); el piso filtra la lista. Si se abre una
    // sección suelta (enlace ?cat=, buscador), se selecciona su piso.
    let piso = null;
    if (SUB_EDIF.includes(id)) { piso = pisoDeCat(id); id = 'embajada'; }
    curCat = id;
    if (piso) curPiso = piso;
    else if (!keepPiso) curPiso = null;
    $('#home').hidden = true;
    syncFabs();
    $('#listview').hidden = false;
    $('#wm').hidden = false;
    const cc = CATS.find(c => c.id === id); $('#catTitle').textContent = cc ? catName(cc) : id;
    const catEx = $('#catExtra');
    if (catEx) catEx.hidden = (id !== 'legislativo');
    $('#q').value = '';
    const sel = $('#fsub');
    const orgs = [];
    inCat(id).forEach(p => { if (!orgs.includes(p.org)) orgs.push(p.org); });
    // Orden pedido por Juan Pablo: primero los subgrupos que tienen más
    // subgrupos propios; de últimos, los que no tienen ninguno.
    const cntOf = {}, ordOf = {};
    inCat(id).forEach(p => {
      const c = (p.orgId && CHILDREN[p.orgId]) ? CHILDREN[p.orgId].length : 0;
      if (cntOf[p.org] === undefined || c > cntOf[p.org]) cntOf[p.org] = c;
      if (ordOf[p.org] === undefined || p.ord < ordOf[p.org]) ordOf[p.org] = p.ord;
    });
    orgs.sort((a, b) => (cntOf[b] - cntOf[a]) || (ordOf[a] - ordOf[b]));
    sel.innerHTML = '<option value="">' + tx('Todos los subgrupos', 'All subgroups') + '</option>' +
      orgs.map(o => '<option value="' + esc(o) + '">' + esc(o) + '</option>').join('');
    sel.value = '';
    $('#fsub2').value = '';
    $('#frow2').hidden = true;
    // En Edificio Colombia el filtro por organización vive bajo «Pisos».
    if (sel) sel.hidden = SUB_EDIF.includes(curCat);
    renderList();
    renderCatBtns();
    renderPisos();
    window.scrollTo(0, 0);
  }
  function onSubChange() {
    const orgName = $('#fsub').value;
    document.querySelectorAll('#catBtnsList .alzemb-btn').forEach(x =>
      x.classList.toggle('on', x.getAttribute('data-org') === orgName));
    const f2 = $('#fsub2'), row2 = $('#frow2');
    let kids = [];
    if (orgName) {
      const person = PEOPLE.find(p => p.cat === curCat && p.org === orgName);
      const oid = person ? person.orgId : null;
      if (oid && CHILDREN[oid]) kids = CHILDREN[oid].slice()
        .sort((a, b) => ((CHILDREN[b] || []).length - (CHILDREN[a] || []).length))
        .map(id => (treeById[id] || {}).name).filter(Boolean);
    }
    if (kids.length) {
      f2.innerHTML = '<option value="">' + tx('Todos', 'All') + '</option>' +
        kids.map(o => '<option value="' + esc(o) + '">' + esc(o) + '</option>').join('');
      f2.value = '';
      row2.hidden = false;
    } else {
      f2.value = '';
      row2.hidden = true;
    }
    renderList();
  }
  function rowHtml(p) {
    return '<div class="row" data-key="' + esc(p.key) + '">' +
      (p.photo ? '<img class="ph" src="' + p.photo + '" alt="">' : '<div class="phx">' + esc(initials(p.name)) + '</div>') +
      '<div class="info"><div class="nm">' + esc(p.name) + '</div>' +
      (p.title ? '<div class="ti">' + esc(titleFor(p, uiLang)) + '</div>' : '') +
      (isCongress(p)
        ? (p.dep ? '<div class="og">' + esc(p.dep) + '</div>' : '')
        : '<div class="og">' + esc(p.org) + (p.dep ? ' · ' + tx('Depende de: ', 'Reports to: ') + esc(p.dep) : '') + '</div>') +
      ((uiLang === 'en' ? (p.en || p.es) : p.es) ? '<p class="fp">' + esc(firstPara(uiLang === 'en' ? (p.en || p.es) : p.es)) + '</p>' : '<p class="fp"><em>' + tx('Sin perfil todavía.', 'No profile yet.') + '</em></p>') +
      '</div>' +
      '<div class="selbar"><button type="button" data-l="es">ES</button><button type="button" data-l="en">EN</button><button type="button" data-l="both">BOTH</button></div>' +
      '<button type="button" class="ver" data-key="' + esc(p.key) + '">' + tx('Ver o descargar', 'View or download') + '</button></div>';
  }
  function renderList() {
    const isEdif = SUB_EDIF.includes(curCat);
    const all = isEdif ? SUB_EDIF.flatMap(id => inCat(id)) : inCat(curCat);
    const nq = norm($('#q').value);
    let list = all;
    let html = '';
    if (isEdif) {
      if (curPiso) list = all.filter(p => pisoHas(p, curPiso));
      if (nq) list = list.filter(p => norm(p.name + ' ' + p.title + ' ' + p.org + ' ' + p.dep).includes(nq));
      PISOS_EDIF.forEach(f => {
        const folks = list.filter(p => pisoHas(p, f.id)).sort((a, b) => (a.ord || 999) - (b.ord || 999));
        if (!folks.length) return;
        html += '<div class="gname"><span>' + esc(pisoTitle(f)) + ' (' + folks.length + ')</span></div>';
        folks.forEach(p => { html += rowHtml(p); });
      });
    } else {
      const sub = $('#fsub').value;
      const sub2 = $('#frow2').hidden ? '' : $('#fsub2').value;
      if (sub2) list = all.filter(p => p.org === sub2);
      else if (sub) list = all.filter(p => p.org === sub);
      if (nq) list = list.filter(p => norm(p.name + ' ' + p.title + ' ' + p.org + ' ' + p.dep).includes(nq));
      const groups = new Map();
      list.forEach(p => { if (!groups.has(p.org)) groups.set(p.org, []); groups.get(p.org).push(p); });
      groups.forEach((folks, org) => {
        const tid = (curCat === 'ejecutivo' && folks[0]) ? folks[0].orgId : '';
        html += '<div class="gname"><span>' + esc(org) + ' (' + folks.length + ')</span>' +
          (tid ? '<a class="vorg" href="organigrama.html?tree=' + encodeURIComponent(tid) + '">' + tx('Ver organigrama', 'View org chart') + '</a>' : '') + '</div>';
        folks.forEach(p => { html += rowHtml(p); });
      });
    }
    $('#groups').innerHTML = html;
    const empty = $('#empty');
    if (!all.length) {
      empty.hidden = false;
      empty.textContent = tx('Todavía no hay perfiles en esta categoría. Se irán agregando a medida que se elaboren.', 'There are no profiles in this category yet. They will be added as they are prepared.');
    } else if (!list.length) {
      empty.hidden = false;
      empty.textContent = tx('Ningún perfil coincide con la búsqueda o el filtro.', 'No profile matches the search or the filter.');
    } else empty.hidden = true;
    document.querySelectorAll('.ver').forEach(b => b.addEventListener('click', () => openProfile(b.dataset.key)));
    paintSelRows();
  }
  $('#back').addEventListener('click', () => {
    $('#listview').hidden = true;
    $('#wm').hidden = true;
    $('#home').hidden = false;
    syncFabs();
    window.scrollTo(0, 0);
  });
  $('#q').addEventListener('input', () => renderList());
  $('#fsub').addEventListener('change', onSubChange);
  $('#fsub2').addEventListener('change', () => renderList());

  // ---------- Búsqueda general en el menú de categorías ----------
  // Busca en TODOS los perfiles (todas las categorías), no solo en la
  // categoría abierta. Insensible a acentos, como la búsqueda por categoría.
  // Desde 2 letras; los resultados se agrupan por categoría y organización
  // y cada tarjeta abre el perfil igual que en la lista por categoría.
  function renderGlobal() {
    const box = $('#gresults');
    const q = norm($('#qg').value.trim());
    if (q.length < 2) { box.innerHTML = ''; return; }
    const catLabel = id => { const c = CATS.find(c => c.id === id); return c ? catName(c) : id; };
    const hits = PEOPLE.filter(p => p.visible && norm(p.name + ' ' + (p.title || '') + ' ' + (p.title_en || '') + ' ' + p.org + ' ' + (p.dep || '') + ' ' + catLabel(p.cat)).includes(q));
    if (!hits.length) {
      box.innerHTML = '<p id="gempty">' + tx('Ningún perfil coincide con la búsqueda.', 'No profile matches the search.') + '</p>';
      return;
    }
    let html = '<p class="gcount">' + hits.length + (hits.length === 1 ? tx(' perfil', ' profile') : tx(' perfiles', ' profiles')) + tx(' en todas las categorías', ' in all categories') + '</p>';
    CATS.forEach(c => {
      const folks = hits.filter(p => p.cat === c.id);
      if (!folks.length) return;
      const orgs = [];
      folks.forEach(p => { if (!orgs.includes(p.org)) orgs.push(p.org); });
      orgs.forEach(org => {
        const of = folks.filter(p => p.org === org);
        const tid = (c.id === 'ejecutivo' && of[0]) ? of[0].orgId : '';
        html += '<div class="gname"><span>' + esc(catLabel(c.id)) + ' · ' + esc(org) + ' (' + of.length + ')</span>' +
          (tid ? '<a class="vorg" href="organigrama.html?tree=' + encodeURIComponent(tid) + '">' + tx('Ver organigrama', 'View org chart') + '</a>' : '') + '</div>';
        of.forEach(p => { html += rowHtml(p); });
      });
    });
    box.innerHTML = html;
    box.querySelectorAll('.ver').forEach(b => b.addEventListener('click', () => openProfile(b.dataset.key)));
    paintSelRows();
  }
  $('#qg').addEventListener('input', renderGlobal);

  // ---------- Sugerencias (el envío llega al Gmail de Juan Pablo vía FormSubmit) ----------
  const sug = $('#sug');
  $('#btnSug').addEventListener('click', () => {
    $('#sugStep1').hidden = false;
    $('#sugForm').hidden = true;
    $('#sugMsg').textContent = '';
    sug.hidden = false;
  });
  $('#sugx').addEventListener('click', () => { sug.hidden = true; });
  sug.addEventListener('click', e => { if (e.target === sug) sug.hidden = true; });
  $('#sugOpt').addEventListener('click', () => {
    $('#sugStep1').hidden = true;
    $('#sugForm').hidden = false;
    $('#sugText').focus();
  });
  $('#sugBack').addEventListener('click', () => {
    $('#sugForm').hidden = true;
    $('#sugStep1').hidden = false;
  });
  $('#sugText').addEventListener('input', e => { $('#sugSend').disabled = !e.target.value.trim(); });
  $('#sugForm').addEventListener('submit', async e => {
    e.preventDefault();
    const txt = $('#sugText').value.trim();
    if (!txt) return;
    const btn = $('#sugSend');
    btn.disabled = true;
    $('#sugMsg').textContent = 'Enviando…';
    try {
      const r = await fetch('https://formsubmit.co/ajax/juan.bogotag@gmail.com', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify((() => {
          const reg = leerRegistro();
          const d = { _subject: 'Sugerencia de perfiles — Repositorio', sugerencia: txt, name: (reg && reg.n) || 'Sin registro' };
          if (reg && reg.e) d.email = reg.e;
          return d;
        })())
      });
      if (!r.ok) throw new Error('envío rechazado');
      $('#sugMsg').textContent = '¡Gracias! Tu sugerencia fue enviada.';
      $('#sugText').value = '';
    } catch (err) {
      $('#sugMsg').innerHTML = 'No se pudo enviar desde aquí. Puedes escribir directamente a <a href="mailto:juan.bogotag@gmail.com">juan.bogotag@gmail.com</a>.';
      btn.disabled = false;
    }
  });


  // ---------- Editor de perfiles y fotos (3 dic 2026, orden de Juan) ----------
  // Solo con la sesión privada: botón «Editar perfil» en la ficha. Los
  // cambios se guardan en Firebase (repositorio/perfiles/<clave>) y se
  // aplican encima de los datos publicados para todos los visitantes;
  // «Restaurar original» borra el cambio y vuelve el dato del repositorio.
  const ED_FB = 'https://asistencia-eventos-cc286-default-rtdb.firebaseio.com/repositorio/perfiles';
  const edKey = k => encodeURIComponent(k).replace(/\./g, '%2E');
  const ED_FIELDS = ['name', 'title_es', 'title_en', 'org', 'dep', 'es', 'en', 'photo'];
  function applyOverride(p, o) {
    if (!o) return;
    ED_FIELDS.forEach(f => { if (typeof o[f] === 'string') p[f] = o[f]; });
    if (o.title_es) p.title = o.title_es;
    p.visible = true;
  }
  fetch(ED_FB + '.json').then(r => r.ok ? r.json() : null).then(all => {
    if (!all) return;
    PEOPLE.forEach(p => applyOverride(p, all[edKey(p.key)]));
    if (!$('#listview').hidden) renderList();
    if ($('#qg').value.trim().length >= 2) renderGlobal();
  }).catch(() => {});
  let edPhotoData = null;
  function paintEditBtn() { const b = $('#medit'); if (b) b.hidden = !privUnlocked(); }
  function openEditor() {
    if (!cur || !privUnlocked()) return;
    edPhotoData = null;
    $('#edName').value = cur.name || '';
    $('#edTitleEs').value = titleFor(cur, 'es');
    $('#edTitleEn').value = titleFor(cur, 'en');
    $('#edOrg').value = cur.org || '';
    $('#edDep').value = cur.dep || '';
    $('#edEs').value = cur.es || '';
    $('#edEn').value = cur.en || '';
    $('#edPhoto').value = '';
    $('#edNoPhoto').checked = false;
    const pv = $('#edPrev');
    if (cur.photo) { pv.src = cur.photo; pv.style.display = ''; } else pv.style.display = 'none';
    $('#edMsg').textContent = '';
    $('#meditor').hidden = false;
    $('#meditor').scrollIntoView({ behavior: 'smooth' });
  }
  $('#medit').addEventListener('click', openEditor);
  $('#edCancel').addEventListener('click', () => { $('#meditor').hidden = true; });
  $('#edPhoto').addEventListener('change', e => {
    const f = e.target.files && e.target.files[0];
    if (!f) return;
    const img = new Image();
    img.onload = () => {
      const c = document.createElement('canvas');
      const sc = Math.min(1, 320 / Math.max(img.width, img.height));
      c.width = Math.round(img.width * sc); c.height = Math.round(img.height * sc);
      c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
      edPhotoData = c.toDataURL('image/jpeg', 0.82);
      const pv = $('#edPrev'); pv.src = edPhotoData; pv.style.display = '';
      $('#edNoPhoto').checked = false;
      URL.revokeObjectURL(img.src);
    };
    img.src = URL.createObjectURL(f);
  });
  $('#edSave').addEventListener('click', async () => {
    if (!cur || !privUnlocked()) return;
    const o = {
      name: $('#edName').value.trim(), title_es: $('#edTitleEs').value.trim(),
      title_en: $('#edTitleEn').value.trim(), org: $('#edOrg').value.trim(),
      dep: $('#edDep').value.trim(), es: $('#edEs').value.trim(), en: $('#edEn').value.trim(),
      photo: $('#edNoPhoto').checked ? '' : (edPhotoData || cur.photo || ''), t: Date.now()
    };
    $('#edMsg').textContent = 'Guardando…';
    try {
      const r = await fetch(ED_FB + '/' + edKey(cur.key) + '.json', { method: 'PUT', body: JSON.stringify(o) });
      if (!r.ok) throw new Error('firebase');
      applyOverride(cur, o);
      openProfile(cur.key);
      if (!$('#listview').hidden) renderList();
      $('#mmsg').textContent = 'Cambios guardados. Ya se ven en la página para todos.';
    } catch (e) { $('#edMsg').textContent = 'No se pudo guardar. Revisa la conexión e inténtalo de nuevo.'; }
  });
  $('#edReset').addEventListener('click', async () => {
    if (!cur || !privUnlocked()) return;
    $('#edMsg').textContent = 'Restaurando…';
    try {
      const r = await fetch(ED_FB + '/' + edKey(cur.key) + '.json', { method: 'DELETE' });
      if (!r.ok) throw new Error('firebase');
      $('#meditor').hidden = true;
      $('#mmsg').textContent = 'Cambio borrado. Recarga la página para ver el perfil original.';
    } catch (e) { $('#edMsg').textContent = 'No se pudo restaurar. Inténtalo de nuevo.'; }
  });

  // ---------- Vista previa del perfil ----------
  let cur = null, curLang = uiLang;
  function openProfile(key) {
    cur = PEOPLE.find(p => p.key === key);
    if (!cur) return;
    curLang = uiLang;
    const img = $('#mph');
    if (cur.photo) { img.src = cur.photo; img.style.display = ''; } else img.style.display = 'none';
    $('#mname').textContent = cur.name;
    $('#morg').textContent = isCongress(cur) ? '' : cur.org;
    $('#mdep').textContent = cur.dep ? (isCongress(cur) ? cur.dep : tx('Depende de: ', 'Reports to: ') + cur.dep) : '';
    $('#mmsg').textContent = '';
    const lk3 = $('#mdl'); if (lk3) lk3.hidden = true;
    const sh3 = $('#mshare'); if (sh3) sh3.hidden = true;
    // El correo solo se ve con la sesión privada iniciada (30 nov 2026,
    // orden de Juan); sin login solo se muestran los teléfonos.
    const ctd = contactOf(cur);
    const vis = ctd ? ctd.filter(r => privUnlocked() || !/@/.test(r.v)) : null;
    const cb = $('#mcontact'); if (cb) cb.hidden = !vis || !vis.length;
    const cp = $('#mcontacto');
    if (cp) { cp.hidden = true; cp.innerHTML = vis ? vis.map(contactRow).join('') : ''; }
    paintCartBtn();
    paintEditBtn();
    $('#meditor').hidden = true;
    paintProfile();
    $('#modal').hidden = false;
  }
  function paintProfile() {
    document.querySelectorAll('.langrow button').forEach(b => b.classList.toggle('on', b.dataset.l === curLang));
    $('#mtitle').textContent = titleFor(cur, curLang);
    const text = cur[curLang] || '';
    $('#mtext').innerHTML = text
      ? paras(text).map(t => '<p>' + esc(t) + '</p>').join('')
      : '<p><em>Este perfil aún no tiene texto en este idioma. Está pendiente de elaboración.</em></p>';
    $('#mword').disabled = !text;
    const lk2 = $('#mdl'); if (lk2) lk2.hidden = true;
    const sh2 = $('#mshare'); if (sh2) sh2.hidden = true;
  }
  document.querySelectorAll('.langrow button').forEach(b => b.addEventListener('click', () => { curLang = b.dataset.l; paintProfile(); }));
  const closeModal = () => { $('#modal').hidden = true; };
  $('#mx').addEventListener('click', closeModal);
  $('#mback').addEventListener('click', closeModal);
  $('#modal').addEventListener('click', e => { if (e.target === $('#modal')) closeModal(); });

  // ---------- Descarga en Word (mismo formato del organigrama) ----------
  // En el celular (Safari) un clic programado tras generar el archivo se ignora:
  // por eso el documento generado queda como un enlace real (#mdl) que el
  // usuario toca para descargarlo. En escritorio/Android se dispara solo.
  let dlURL = null, dlFile = null;
  $('#mword').addEventListener('click', async () => {
    if (!cur) return;
    $('#mmsg').textContent = 'Generando el documento…';
    const lk = $('#mdl'); if (lk) lk.hidden = true;
    const sh0 = $('#mshare'); if (sh0) sh0.hidden = true;
    try {
      const r = await wordProfile(cur, curLang);
      if (dlURL) URL.revokeObjectURL(dlURL);
      dlURL = URL.createObjectURL(r.blob);
      dlFile = new File([r.blob], r.name, { type: r.blob.type || 'application/vnd.openxmlformats-officedocument.wordprocessingml.document' });
      const a = $('#mdl');
      a.href = dlURL;
      a.setAttribute('download', r.name);
      a.textContent = '⬇ Descargar: ' + r.name;
      const sh = $('#mshare');
      const canShare = !!(sh && navigator.canShare && navigator.canShare({ files: [dlFile] }));
      // La descarga queda SIEMPRE disponible: en el computador es la vía que
      // funciona. «Compartir / Guardar» se suma cuando el equipo lo permite.
      a.hidden = false;
      if (sh) sh.hidden = !canShare;
      $('#mmsg').textContent = canShare
        ? 'Documento generado. En el celular puedes usar «Compartir / Guardar»; en el computador, «Descargar».'
        : 'Documento generado. Si no se descarga solo, toca el botón azul de descarga.';
      if (!/iPhone|iPad|iPod/.test(navigator.userAgent || '')) a.click();
    } catch (e) {
      $('#mmsg').textContent = 'No se pudo generar el documento.';
    }
  });
  $('#mshare').addEventListener('click', async () => {
    if (!dlFile) return;
    try { await navigator.share({ files: [dlFile] }); } catch (e) {}
  });

  async function wordProfile(p, lang) {
    const {
      Document, Packer, Paragraph, TextRun, ImageRun, AlignmentType, Header,
      HorizontalPositionRelativeFrom: HR, HorizontalPositionAlign: HA,
      VerticalPositionRelativeFrom: VR, TextWrappingType: TW, TextWrappingSide: TS, LineRuleType
    } = docx;
    const now = new Date(), p2 = n => String(n).padStart(2, '0'), yy = p2(now.getFullYear() % 100);
    const dt = lang === 'es' ? p2(now.getDate()) + '.' + p2(now.getMonth() + 1) + '.' + yy
                             : p2(now.getMonth() + 1) + '.' + p2(now.getDate()) + '.' + yy;
    const run = (t, o) => new TextRun({ text: t, font: 'Arial', size: 24, ...(o || {}) });
    const ch = [];
    const ttlTitle = titleFor(p, lang);
    let ttl = p.name + (p.title ? ', ' + (lang === 'es' && isCongress(p) ? ttlTitle.charAt(0).toLowerCase() + ttlTitle.slice(1) : ttlTitle) : '');
    if (!isCongress(p) && p.org && ttl.indexOf(p.org) < 0) ttl += ', ' + p.org;
    ch.push(new Paragraph({ alignment: AlignmentType.CENTER, spacing: { line: 240, after: 160 }, children: [run(ttl, { bold: true })] }));
    ch.push(new Paragraph({
      alignment: AlignmentType.RIGHT, spacing: { line: 240, after: 160 },
      children: [new TextRun({ text: 'V.' + dt + ' ' + (now.getHours() < 12 ? 'AM' : 'PM'), font: 'Arial', size: 16 })]
    }));
    let img = null;
    if (p.photo) {
      const im = await new Promise(r => { const x = new Image(); x.onload = () => r(x); x.onerror = () => r(null); x.src = p.photo; });
      if (im) {
        const b = atob(p.photo.split(',')[1]), u = new Uint8Array(b.length);
        for (let j = 0; j < b.length; j++) u[j] = b.charCodeAt(j);
        img = new ImageRun({
          type: p.photo.indexOf('data:image/png') === 0 ? 'png' : 'jpg',
          data: u,
          transformation: { width: 189, height: Math.round(189 * im.height / im.width) },
          floating: {
            horizontalPosition: { relative: HR.MARGIN, align: HA.LEFT },
            verticalPosition: { relative: VR.PARAGRAPH, offset: 13970 },
            allowOverlap: true, behindDocument: false,
            wrap: { type: TW.TIGHT, side: TS.BOTH_SIDES },
            margins: { left: 114300, right: 114300 }
          }
        });
      }
    }
    paras(p[lang] || '').forEach((t, i) => ch.push(new Paragraph({
      alignment: AlignmentType.JUSTIFIED,
      spacing: { after: 160, line: 360, lineRule: LineRuleType.AT_LEAST },
      children: (i === 0 && img ? [img] : []).concat([run(t)])
    })));
    // Encabezado de página: membrete de la Embajada, centrado, 2,91 cm de ancho (110 px)
    const db = s => {
      const b = atob(s.split(',')[1]), u = new Uint8Array(b.length);
      for (let j = 0; j < b.length; j++) u[j] = b.charCodeAt(j);
      return u;
    };
    let hdr = null;
    if (typeof LOGO_EMB !== 'undefined' && LOGO_EMB) {
      hdr = new Header({
        children: [new Paragraph({
          alignment: AlignmentType.CENTER,
          children: [new ImageRun({ type: 'png', data: db(LOGO_EMB), transformation: { width: 110, height: 49 } })]
        })]
      });
    }
    const buf = await (await Packer.toBlob(new Document({
      styles: { default: { document: { run: { font: 'Arial', size: 24 } } } },
      sections: [{
        properties: { page: { size: { width: 12240, height: 15840 }, margin: { top: 1134, right: 1418, bottom: 1134, left: 1418, header: 720 } } },
        ...(hdr ? { headers: { default: hdr } } : {}),
        children: ch
      }]
    }))).arrayBuffer();
    const z = await JSZip.loadAsync(buf);
    let x = await z.file('word/document.xml').async('string');
    const fixR = s => s.replace(/<w:rPr>([\s\S]*?)<\/w:rPr>/g, (m, g) => {
      const f = g.match(/<w:rFonts[^>]*\/>/);
      return f ? '<w:rPr>' + f[0] + g.replace(f[0], '') + '</w:rPr>' : m;
    });
    x = x.replace(/<wp:wrapTight\/>/g, '<wp:wrapTight wrapText="bothSides"><wp:wrapPolygon edited="0"><wp:start x="0" y="0"/><wp:lineTo x="0" y="21600"/><wp:lineTo x="21600" y="21600"/><wp:lineTo x="21600" y="0"/><wp:lineTo x="0" y="0"/></wp:wrapPolygon></wp:wrapTight>');
    x = fixR(x);
    z.file('word/document.xml', x);
    for (const nm of Object.keys(z.files)) if (/^word\/(styles|header\d*|footer\d*)\.xml$/.test(nm)) z.file(nm, fixR(await z.file(nm).async('string')));
    const blob = await z.generateAsync({ type: 'blob', mimeType: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document' });
    const slug = p.name.replace(/[^\wáéíóúñ]+/gi, '_').replace(/^_+|_+$/g, '');
    return { blob, name: (lang === 'es' ? 'Perfil_' : 'Profile_') + slug + '_V_' + dt + '_JPGB' + (lang === 'es' ? '' : '_EN') + '.docx' };
  }

  // ---------- Contactos verificados ----------
  // Correo oficial de Boone (consta en la base del evento de la Embajada) y
  // contactos de oficina verificados de PM, CT, P y DDTC. Clave: id del nodo.
  const PM_OF = [
    { k: 'Correo de oficina (PM-CPA)', v: 'PM-CPA@state.gov' },
    { k: 'Correo de oficina (Outreach PM)', v: 'T_Outreach_PM@State.gov' },
    { k: 'Teléfono del front office (PM)', v: '(202) 647-9022' }
  ];
  const CT_OF = [{ k: 'Teléfono de la oficina del Coordinador (CT)', v: '(202) 647-9892' }];
  const CONTACTOS = {
    d20: [{ k: 'Correo oficial', v: 'chase.l.boone.civ@mail.mil' }],
    po20: [{ k: 'Correo oficial', v: 'chase.l.boone.civ@mail.mil' }],
    s3: [{ k: 'Teléfono de su oficina (P)', v: '(202) 647-2471' }],
    s4: [{ k: 'Correo oficial', v: 'DiNannoT@state.gov' }],
    c1: CT_OF, c2: CT_OF, c3: CT_OF, c4: CT_OF,
    m1: PM_OF, m3: PM_OF, m5: PM_OF,
    m4: PM_OF.concat([
      { k: 'Correo de su dirección (DDTC)', v: 'DDTCResponseTeam@state.gov' },
      { k: 'Teléfono DDTC', v: '(202) 663-1282' }
    ])
  };
  // Correos de la base del evento de la Embajada (V17.11.26): personas del
  // foro que viven en Torio sin ser nodos del organigrama (clave «ex|<id>»).
  const CONTACTOS_EX = {
    "gonzalez-bogota": [{"k": "Correo de contacto", "v": "jgonzalez@colombiaemb.org"}],
    beasley: [{ k: 'Correo oficial', v: 'John.A.Beasley@usdoj.gov' }],
    barbulescu: [{ k: 'Correo oficial', v: 'Ruxandra.Barbulescu@usdoj.gov' }],
    kocheulov: [{ k: 'Correo oficial', v: 'Vladimir.Kocheulov@usdoj.gov' }],
    lee: [{ k: 'Correo oficial', v: 'Courtney.Lee2@usdoj.gov' }],
    ormsby: [{ k: 'Correo oficial', v: 'Jesse.Ormsby@usdoj.gov' }],
    york: [{ k: 'Correo oficial', v: 'Aaron.E.York@usdoj.gov' }],
    fishman: [{ k: 'Correo oficial', v: 'FishmanKA@state.gov' }],
    "algarra": [{"k": "Correo oficial", "v": "defenseattache@colombiaemb.org"}],
    "velez": [{"k": "Correo de contacto", "v": "valentinavelezc2@gmail.com"}],
    "vargas-cano": [{"k": "Correo oficial", "v": "militaryattache@colombiaemb.org"}],
    "villa": [{"k": "Correo oficial", "v": "oattache@colombiaemb.org"}],
    "diaz-irreno": [{"k": "Correo oficial", "v": "adjuntomil1@colombiaemb.org"}],
    "cabrera": [{"k": "Correo oficial", "v": "navalattache@colombiaemb.org"}],
    "arias": [{"k": "Correo oficial", "v": "navofsec@colombiaemb.org"}],
    "lopez-duque": [{"k": "Correo oficial", "v": "airattache@colombiaemb.org"}],
    "urrea": [{"k": "Correo oficial", "v": "john.urrea@correo.policia.gov.co"}, {"k": "Correo alterno", "v": "policeattache@colombiaemb.org"}],
    "martinez-ossa": [{"k": "Correo oficial", "v": "misionmilitaroea@cgfm.mil.co"}, {"k": "Correo alterno", "v": "juan.martinez@fac.mil.co"}],
    "velasco-carabali": [{"k": "Correo oficial", "v": "misionmilitaroea@cgfm.mil.co"}],
    "parra": [{"k": "Correo oficial", "v": "Agrepol.eeuu@policia.gov.co"}],
    "peterson": [{"k": "Correo oficial", "v": "JULIA.PETERSON@cbp.dhs.gov"}],
    "madigan": [{"k": "Correo oficial", "v": "keith.madigan@cbp.dhs.gov"}],
    "hui": [{"k": "Correo oficial", "v": "Dennis.Hui2@usdoj.gov"}],
    "bodner": [{"k": "Correo oficial", "v": "Amy.Bodner@usdoj.gov"}],
    "fuse": [{"k": "Correo oficial", "v": "Marisa.Fuse@usdoj.gov"}],
    "thomas": [{"k": "Correo oficial", "v": "Clotilde.Alexandra-Estelle.Thomas@usdoj.gov"}],
    "zegar": [{"k": "Correo oficial", "v": "Allison.Zegar@usdoj.gov"}],
    "burgos": [{"k": "Correo oficial", "v": "Isabella.Burgos@usdoj.gov"}],
    "stackhouse": [{"k": "Correo oficial", "v": "StackhouseT@state.gov"}],
    "kitt": [{"k": "Correo oficial", "v": "ellen.e.kitt.civ@mail.mil"}],
    "besosa": [{"k": "Correo oficial", "v": "miguel.a.besosa.ctr@mail.mil"}],
    "bello": [{"k": "Correo oficial", "v": "mauricio.bello@dodiis.mil"}],
    "wilson": [{"k": "Correo oficial", "v": "joshua.b.wilson.mil@us.navy.mil"}],
    "spalding": [{"k": "Correo oficial", "v": "luc.p.spalding.mil@us.navy.mil"}],
    "norkiewicz": [{"k": "Correo oficial", "v": "Collin.norkiewicz@us.af.mil"}],
    "jacquez": [{"k": "Correo oficial", "v": "Alissa.m.jacquez.civ@army.mil"}],
    "ortiz": [{"k": "Correo oficial", "v": "michael.c.ortiz@dea.gov"}],
    "cannavo": [{"k": "Correo oficial", "v": "nmcannavo@fbi.gov"}],
    "kroger": [{"k": "Correo oficial", "v": "KrogerKB@state.gov"}],
    "blasini": [{"k": "Correo oficial", "v": "DeJesusP@state.gov"}],
    "carrera": [{"k": "Correo oficial", "v": "CarreraM2@state.gov"}],
    "auger": [{"k": "Correo oficial", "v": "AugerVE@state.gov"}],
    "polga-hecimovich": [{"k": "Correo oficial", "v": "polgahec@usna.edu"}],
    "arnold": [{"k": "Correo oficial", "v": "ArnoldJM@state.gov"}],
    "meade": [{"k": "Correo oficial", "v": "klmeade@fbi.gov"}],
    "underwood": [{"k": "Correo oficial", "v": "jtunderwood@fbi.gov"}],
    "velasco": [{"k": "Correo oficial", "v": "simon.velasco@hq.dhs.gov"}],
    "liang": [{"k": "Correo oficial", "v": "Jingqi.Liang.Civ@mail.smil.mil"}],
    "brantley": [{"k": "Correo oficial", "v": "courtney.brantley@hq.dhs.gov"}],
    "liberatori": [{"k": "Correo", "v": "argattache@amilusa.com"}, {"k": "Correo alterno", "v": "ararmy.assistante@gmail.com"}],
    "gorigoitia": [{"k": "Correo", "v": "agremil@mmchusa.org"}, {"k": "Correo alterno", "v": "paula@mmchusa.org"}],
    "santamaria": [{"k": "Correo oficial", "v": "defenseattache@colombiaemb.org"}, {"k": "Correo", "v": "oattache@colombiaemb.org"}, {"k": "Correo alterno", "v": "luicard@gmail.com"}],
    "correa": [{"k": "Correo", "v": "agremilusa@yahoo.com"}, {"k": "Correo alterno", "v": "epcastilloc@ejercito.mil.ec"}],
    "skeete": [{"k": "Correo", "v": "jskeete@minfor.gov.gy"}],
    "diaz": [{"k": "Correo", "v": "misionmilitaruy@gmail.com"}],
    "chini": [{"k": "Correo", "v": "osva_chini@hotmail.com"}],
    "barros": [{"k": "Correo", "v": "adneuc@gmail.com"}],
    "acevedo": [{"k": "Correo", "v": "jefe@chilenavy.us"}],
    "duarte": [{"k": "Correo", "v": "friasduartefranklinodalis@gmail.com"}],
    "rueda": [{"k": "Correo", "v": "fabriciorueda@armada.mil.ec"}],
    "gavarrete": [{"k": "Correo", "v": "agredef.esa025@gmail.com"}],
    "archila": [{"k": "Correo", "v": "agremil.gt@gmail.com"}],
    "mejia": [{"k": "Correo", "v": "def.honduras.dc@ffaa.mil.hn"}],
    "espinoza": [{"k": "Correo", "v": "defensausa@mre.gov.py"}],
    "angulo": [{"k": "Correo", "v": "oscar.oliva@marina.pe"}],
    "jessen": [{"k": "Correo", "v": "jessenbak@foreign.gov.tt"}],
    "tocci": [{"k": "Correo", "v": "ruizvictor1974@gmail.com"}],
    "looman": [{"k": "Correo", "v": "erikjan.looman@minbuza.nl"}],
    "woolrich": [{"k": "Correo", "v": "agrenavusa@semar.gob.mx"}],
    "charpentier": [{"k": "Correo", "v": "christophe.charpentier@diplomatie.gouv.fr"}],
    "gore": [{"k": "Correo", "v": "NavalAttacheUSA@nzdf.mil.nz"}],
    "tremblay": [{"k": "Correo", "v": "luc.Tremblay6@forces.gc.ca"}],
    "mugica": [{"k": "Correo", "v": "cmugicaruiz@fn.mde.es"}],
    "ledridge": [{"k": "Correo", "v": "matthew.j.ledridge.mil@us.navy.mil"}],
    "griffin": [{"k": "Correo", "v": "lydia.a.griffin.mil@us.navy.mil"}],
    "gilbert": [{"k": "Correo", "v": "FLO_HQMC@usmc.mil"}],
    "croker": [{"k": "Correo", "v": "brian.croker.civ@usmc.mil"}],
    "chapman": [{"k": "Correo", "v": "brian.m.chapman@uscg.mil"}],
    "cbodner": [{"k": "Correo", "v": "christopher.p.bodner@uscg.mil"}],
    "varona": [{"k": "Correo", "v": "david.c.varona.mil@us.navy.mil"}],
    "frost": [{"k": "Correo", "v": "david.frost3@defence.gov.au"}],
    "ambrogi": [{"k": "Correo", "v": "airattacheassistant.ar@gmail.com"}],
    "santana": [{"k": "Correo", "v": "jsantanasom@gmail.com"}],
    "lopez": [{"k": "Correo", "v": "agrefap.usa@outlook.com"}],
    "camara": [{"k": "Correo", "v": "attache.adeua@fab.mil.br"}, {"k": "Correo alterno", "v": "secretaria.adeua@fab.mil.br"}],
    "vaca": [{"k": "Correo", "v": "eafattache@yahoo.com"}],
    "grady": [{"k": "Correo oficial", "v": "Dana.W.Grady@uscg.mil"}],
    "roncone": [{"k": "Correo oficial", "v": "Nita_V_Lalla@ondcp.eop.gov"}],
    "diabate": [{"k": "Correo oficial", "v": "sdiabate@bowiestate.edu"}],
    "velasquez-de-bedout": [{"k": "Correo oficial", "v": "jvelasqu@purdue.edu"}],
    "stewart": [{"k": "Correo oficial", "v": "Eric@bahp.com"}],
    "komst": [{"k": "Correo oficial", "v": "gia@bahp.com"}],
    "herrington": [{"k": "Correo oficial", "v": "nherrington@uschamber.com"}],
    "vence": [{"k": "Correo oficial", "v": "cvence@uschamber.com"}],
    "cordeiro-guerra": [{"k": "Correo oficial", "v": "sguerra@worldbankgroup.org"}],
    "goettman": [{"k": "Correo oficial", "v": "Jeffrey.W.Goettman@ustr.eop.gov"}],
    "o-brien": [{"k": "Correo oficial", "v": "Daniel.c.obrien@ustr.eop.gov"}],
    "silva": [{"k": "Correo oficial", "v": "Raquel.R.Silva@ustr.eop.gov"}],
    "whitten": [{"k": "Correo oficial", "v": "Sarah.Whitten@exim.gov"}],
    "mateer": [{"k": "Correo oficial", "v": "Carter.Mateer@exim.gov"}],
    "michelle-johnson": [{"k": "Correo oficial", "v": "Michelle.Johnson@dfc.gov"}],
    "mieth": [{"k": "Correo oficial", "v": "conner.mieth@dfc.gov"}],
    "fogel": [{"k": "Correo oficial", "v": "David.fogel@trade.gov"}],
    "esteves": [{"k": "Correo oficial", "v": "gabriel.esteves@trade.gov"}],
    "abbott": [{"k": "Correo oficial", "v": "Devin.Abbott@usda.gov"}],
    "melzi": [{"k": "Correo oficial", "v": "rmelzi@as-coa.org"}],
    "zubillaga": [{"k": "Correo oficial", "v": "gzubillaga@as-coa.org"}],
    "esguerra-portocarrero": [{"k": "Correo oficial", "v": "jcesguerra@esguerrajhr.com"}],
    "reyes-rodriguez": [{"k": "Correo oficial", "v": "camilor.rodriguez@utadeo.edu.co"}],
    "ahimbisibwe": [{"k": "Correo oficial", "v": "AhimbisibweAN@state.gov"}],
    "douglas": [{"k": "Correo oficial", "v": "DouglasCF2@state.gov"}],
    "ensman": [{"k": "Correo oficial", "v": "EnsmanKE@state.gov"}],
    "flores": [{"k": "Correo oficial", "v": "FloresVS@state.gov"}],
    "kolby": [{"k": "Correo oficial", "v": "KolbI@state.gov"}],
    "kwon": [{"k": "Correo oficial", "v": "KwonC@state.gov"}],
    "martin": [{"k": "Correo oficial", "v": "MartinMM2@state.gov"}],
    "newnham": [{"k": "Correo oficial", "v": "NewnhamMA@state.gov"}],
    "okindo": [{"k": "Correo oficial", "v": "okindosb@state.gov"}],
    "olowski": [{"k": "Correo oficial", "v": "OFM_FrontOffice@state.gov"}],
    "quinones-mercado": [{"k": "Correo oficial", "v": "Quinones-MercadoR@state.gov"}],
    "quiroz": [{"k": "Correo oficial", "v": "QuirozF@state.gov"}],
    "robinson": [{"k": "Correo oficial", "v": "robinsonca3@state.gov"}],
    "walker": [{"k": "Correo oficial", "v": "WalkerP@state.gov"}],
    "walt": [{"k": "Correo oficial", "v": "WaltAC@state.gov"}],
    "ellenport": [{"k": "Correo oficial", "v": "EllenportAS@state.gov"}],
    "mendel": [{"k": "Correo oficial", "v": "MendelGM@state.gov"}],
    "olinger": [{"k": "Correo oficial", "v": "OlingerRM@state.gov"}],
    "coates": [{"k": "Correo oficial", "v": "CoatesBS@state.gov"}]
  };
  // Correos de la misma base para centros de pensamiento (clave «ct|<id>»).
  // OJO: el correo que la base trae para Marczak es el de Isabella Palacios;
  // no se usa para no publicar un dato errado.
  const CONTACTOS_CT = {
    'ford-maldonado': [{ k: 'Correo oficial', v: 'mford@americafirstpolicy.com' }],
    'sinfoto-rafael-de-osma': [{ k: 'Correo oficial', v: 'rdeosma@as-coa.org' }],
    'hernandez-roy': [{ k: 'Correo oficial', v: 'ChernandezRoy@csis.org' }],
    'martinez-fernandez': [{ k: 'Correo oficial', v: 'andres.martinezfernandez@heritage.org' }],
    'scharifker': [{ k: 'Correo oficial', v: 'DScharifker@meridian.org' }],
    'dippell': [{ k: 'Correo oficial', v: 'mdippell@ndi.org' }],
    'garrastazu': [{ k: 'Correo de la oficina (IRI)', v: 'info@iri.org' }],
    'feith': [{ k: 'Correo', v: 'davidjfeith@gmail.com' }],
    'fontaine': [{ k: 'Correo de su asistente', v: 'kkoett@cnas.org' }],
    'restrepo': [{ k: 'Correo', v: 'dan.restrepo@gmail.com' }],
    'billingslea': [{ k: 'Correo oficial', v: 'mbillingslea@hudson.org' }],
    'chertoff': [{ k: 'Correo oficial', v: 'michael.chertoff@chertoffgroup.com' }, { k: 'Correo de su asistente', v: 'meggie.trusty@chertoffgroup.com' }],
    'mckinley': [{ k: 'Correo oficial', v: 'pmmckinley@cohengroup.net' }],
    'boston': [{ k: 'Correo oficial', v: 'Scott_Boston@rand.org' }],
    'pernin': [{ k: 'Correo oficial', v: 'Christopher_Pernin@rand.org' }],
    'chorev': [{ k: 'Correo oficial', v: 'mchorev@rand.org' }]
  };
  function contactOf(p) {
    if (!p) return null;
    if (p.key.indexOf('ex|') === 0) return CONTACTOS_EX[p.key.split('|')[1]] || null;
    if (p.cat === 'ejecutivo') return CONTACTOS[p.key.split('|')[2]] || null;
    if (p.cat === 'centros') return CONTACTOS_CT[p.key.split('|')[1]] || null;
    return null;
  }
  function contactRow(r) {
    const v = esc(r.v);
    const link = /@/.test(r.v)
      ? '<a href="mailto:' + v + '">' + v + '</a>'
      : (/^[\d(]/.test(r.v) ? '<a href="tel:' + r.v.replace(/[^+\d]/g, '') + '">' + v + '</a>' : v);
    return '<div class="crow"><span class="ck">' + esc(r.k) + ': </span>' + link + '</div>';
  }
  $('#mcontact').addEventListener('click', () => {
    const cp = $('#mcontacto');
    if (cp) cp.hidden = !cp.hidden;
  });

  // ---------- Foto ampliable ----------
  $('#mph').addEventListener('click', () => {
    if (!cur || !cur.photo) return;
    $('#zoomImg').src = cur.photo;
    $('#zoom').hidden = false;
  });
  $('#zoom').addEventListener('click', () => { $('#zoom').hidden = true; });

  // ---------- Eventos guardados ----------
  // Los eventos viven en este dispositivo (localStorage), sin servidor.
  // Cada evento guarda su nombre, fecha, lugar y sus propios invitados
  // (perfiles del Repositorio + personas externas). El espacio de trabajo
  // —la carpeta y las personas externas— es el del evento abierto; cuando
  // no hay evento abierto, es la carpeta global de siempre, para una
  // descarga rápida sin guardar nada.
  let events = [];
  try { events = JSON.parse(localStorage.getItem('torio_eventos_v1') || '[]'); } catch (e) { events = []; }
  events = (events || []).filter(ev => ev && ev.id && typeof ev.id === 'string');
  const saveEvents = () => { try { localStorage.setItem('torio_eventos_v1', JSON.stringify(events)); } catch (e) {} };
  function newEvId() { return 'ev' + Date.now().toString(36) + Math.floor(Math.random() * 1296).toString(36); }
  let curEvent = null;
  try { const oid = localStorage.getItem('torio_evento_abierto_v1'); if (oid) curEvent = events.find(ev => ev.id === oid) || null; } catch (e) {}
  const saveOpenEvent = () => { try { if (curEvent && events.indexOf(curEvent) >= 0) localStorage.setItem('torio_evento_abierto_v1', curEvent.id); else localStorage.removeItem('torio_evento_abierto_v1'); } catch (e) {} };
  function eventGuestCount(ev) {
    const seen = new Set();
    (ev.guests || []).forEach(x => { if (x && x.key) seen.add(x.key); });
    return seen.size + (ev.externals || []).length;
  }
  function fmtEvDate(d) {
    if (!d) return '';
    const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(d);
    if (!m) return d;
    const months = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'];
    return (+m[3]) + ' ' + months[+m[2] - 1] + ' ' + m[1];
  }
  // Borrador que se está creando (todavía no está en la lista) y el espacio
  // de trabajo anterior, para restaurarlo si se cierra sin guardar.
  let draftPrev = null;

  // ---------- Carpeta de perfiles (como un carrito) ----------
  let cart = [];
  if (curEvent) cart = (curEvent.guests || []).slice();
  else { try { cart = JSON.parse(localStorage.getItem('torio_carpeta_v1') || '[]'); } catch (e) { cart = []; } }
  cart = cart.filter(x => x && PEOPLE.some(p => p.key === x.key));
  const saveCart = () => {
    if (curEvent) { curEvent.guests = cart.map(x => ({ key: x.key, lang: x.lang })); saveEvents(); }
    else { try { localStorage.setItem('torio_carpeta_v1', JSON.stringify(cart)); } catch (e) {} }
  };
  const inCart = key => cart.some(x => x.key === key);
  function paintCartBtn() {
    const b = $('#madd');
    if (!b || !cur) return;
    b.textContent = inCart(cur.key) ? '📁 Quitar de la carpeta' : '📁 Agregar a la carpeta';
  }
  function renderCart() {
    const badge = $('#cartN');
    badge.hidden = !cart.length;
    badge.textContent = cart.length;
    const list = $('#cartList');
    if (!cart.length) {
      list.innerHTML = '<p class="cempty">La carpeta está vacía. Abre un perfil y toca «Agregar a la carpeta».</p>';
    } else {
      list.innerHTML = cart.map((x, i) => {
        const p = PEOPLE.find(q => q.key === x.key);
        if (!p) return '';
        return '<div class="citem">' +
          (p.photo ? '<img src="' + p.photo + '" alt="">' : '<div class="cphx">' + esc(initials(p.name)) + '</div>') +
          '<div class="cinfo"><b>' + esc(p.name) + '</b><small>' + (x.lang === 'en' ? 'Perfil en inglés' : 'Perfil en español') + '</small></div>' +
          '<button type="button" class="crm" data-i="' + i + '" aria-label="Quitar de la carpeta">✕</button></div>';
      }).join('');
      list.querySelectorAll('.crm').forEach(b => b.addEventListener('click', () => {
        cart.splice(+b.dataset.i, 1);
        saveCart(); paintWorkspace();
      }));
    }
    $('#cartGen').disabled = !cart.length;
    $('#cartZip').disabled = cart.length < 2;
    if (!cart.length) $('#cartOpts').hidden = true;
    const dl = $('#cartDl'); if (dl) dl.hidden = true;
    const cs = $('#cartShare'); if (cs) cs.hidden = true;
    const evm = $('#evModal');
    if (evm && !evm.hidden) paintEventoResumen();
  }
  $('#madd').addEventListener('click', () => {
    if (!cur) return;
    if (inCart(cur.key)) cart = cart.filter(x => x.key !== cur.key);
    else cart.push({ key: cur.key, lang: curLang });
    saveCart(); paintWorkspace();
  });
  $('#cartFab').addEventListener('click', () => {
    const p = $('#cartPanel');
    p.hidden = !p.hidden;
    if (!p.hidden) renderCart();
  });
  $('#cartX').addEventListener('click', () => { $('#cartPanel').hidden = true; });
  $('#cartClear').addEventListener('click', () => {
    cart = []; saveCart(); paintWorkspace();
    $('#cartMsg').textContent = '';
  });
  let genURL = null, genFile = null;
  function offerFile(blob, name, linkEl) {
    if (genURL) URL.revokeObjectURL(genURL);
    genURL = URL.createObjectURL(blob);
    genFile = new File([blob], name, { type: blob.type || 'application/octet-stream' });
    const a = linkEl || $('#cartDl');
    a.href = genURL;
    a.setAttribute('download', name);
    a.textContent = '⬇ Descargar: ' + name;
    a.hidden = false;
    const cs = $('#cartShare');
    if (!linkEl && cs && navigator.canShare && navigator.canShare({ files: [genFile] })) cs.hidden = false;
    if (!/iPhone|iPad|iPod/.test(navigator.userAgent || '')) a.click();
  }
  $('#cartZip').addEventListener('click', async () => {
    const items = cart.map(x => ({ p: PEOPLE.find(q => q.key === x.key), lang: x.lang })).filter(x => x.p);
    if (items.length < 2) return;
    $('#cartMsg').textContent = 'Generando ' + items.length + ' documentos…';
    try {
      const z = new JSZip();
      const used = {};
      const folders = {};
      for (const it of items) {
        const r = await wordProfile(it.p, it.lang);
        // Una subcarpeta por persona; adentro va ES, EN o ambos,
        // según lo seleccionado en la carpeta.
        let folder = (it.p.name || 'Sin nombre').replace(/[\\/:*?"<>|]/g, '-').replace(/\s+/g, ' ').trim().replace(/[. ]+$/, '') || 'Sin nombre';
        if (folders[folder] && folders[folder] !== it.p.key) folder += ' (' + it.p.key.replace(/[\\/:*?"<>|]/g, '-') + ')';
        folders[folder] = it.p.key;
        let path = folder + '/' + r.name;
        if (used[path]) path = path.replace(/\.docx$/, '_' + (used[path] + 1) + '.docx');
        used[folder + '/' + r.name] = (used[folder + '/' + r.name] || 0) + 1;
        z.file(path, r.blob);
      }
      const blob = await z.generateAsync({ type: 'blob' });
      const now = new Date(), p2 = n => String(n).padStart(2, '0');
      const zn = 'Carpeta_Repositorio_' + now.getFullYear() + p2(now.getMonth() + 1) + p2(now.getDate()) + '.zip';
      offerFile(blob, zn);
      $('#cartMsg').textContent = 'Carpeta lista: ' + items.length + ' perfiles en ' + Object.keys(folders).length + ' subcarpetas, en un solo ZIP.';
    } catch (e) {
      $('#cartMsg').textContent = 'No se pudo generar la carpeta.';
    }
  });
  $('#cartShare').addEventListener('click', async () => {
    if (!genFile) return;
    try { await navigator.share({ files: [genFile] }); } catch (e) {}
  });
  // Selección rápida: con el modo activo, tocar una tarjeta la agrega o la
  // quita de la carpeta sin abrir la ficha.
  let selMode = false;
  function inCartLang(key, lang) { return cart.some(x => x.key === key && x.lang === lang); }
  function paintSelRows() {
    document.querySelectorAll('#groups .row, #gresults .row').forEach(r => {
      const k = r.dataset.key;
      r.classList.toggle('sel', !!k && inCart(k));
      r.querySelectorAll('.selbar button').forEach(b => {
        const l = b.dataset.l;
        b.classList.toggle('on', !!k && (l === 'both'
          ? (inCartLang(k, 'es') && inCartLang(k, 'en'))
          : inCartLang(k, l)));
      });
    });
  }
  $('#selFab').addEventListener('click', () => {
    selMode = !selMode;
    $('#selFab').classList.toggle('on', selMode);
    document.body.classList.toggle('selmode', selMode);
    paintSelRows();
  });
  function selTap(e) {
    if (!selMode) return;
    const row = e.target.closest('.row');
    if (!row || !row.dataset.key) return;
    if (e.target.closest('.ver')) return;
    const btn = e.target.closest('.selbar button');
    const key = row.dataset.key, l = btn ? btn.dataset.l : 'both';
    if (l === 'both') {
      if (inCartLang(key, 'es') && inCartLang(key, 'en')) cart = cart.filter(x => x.key !== key);
      else {
        if (!inCartLang(key, 'es')) cart.push({ key, lang: 'es' });
        if (!inCartLang(key, 'en')) cart.push({ key, lang: 'en' });
      }
    } else if (inCartLang(key, l)) {
      cart = cart.filter(x => !(x.key === key && x.lang === l));
    } else {
      cart.push({ key, lang: l });
    }
    saveCart(); paintWorkspace();
  }
  $('#groups').addEventListener('click', selTap);
  $('#gresults').addEventListener('click', selTap);
  $('#cartGen').addEventListener('click', () => {
    const o = $('#cartOpts');
    o.hidden = !o.hidden;
  });
  $('#cartXlsx').addEventListener('click', async () => {
    const seenM = new Set();
    const items = cart.map(x => PEOPLE.find(q => q.key === x.key))
      .filter(p => p && !seenM.has(p.key) && seenM.add(p.key));
    if (!items.length) return;
    $('#cartMsg').textContent = 'Generando la matriz…';
    try {
      const blob = await buildXlsx(items.map(matrixRow));
      const now = new Date(), p2 = n => String(n).padStart(2, '0');
      offerFile(blob, 'Matriz_Repositorio_' + now.getFullYear() + p2(now.getMonth() + 1) + p2(now.getDate()) + '.xlsx');
      $('#cartMsg').textContent = 'Matriz lista: ' + items.length + ' personas.';
    } catch (e) {
      $('#cartMsg').textContent = 'No se pudo generar la matriz.';
    }
  });

  // ---------- Crear evento ----------
  // La matriz del evento se arma con los perfiles de la carpeta (los mismos
  // que «Generar matriz en Excel») más las personas externas que se agregan
  // aquí. La descarga trae UNA sola pestaña, «Matriz» (seleccionados +
  // externos, con las 10 columnas de la matriz, el QR y la columna «Grupo»
  // de los externos aislados por matriz). El QR se genera en
  // cada descarga a partir del nombre del invitado (ev|<apellido>-<nombre>);
  // no se pre-genera ningún QR para los perfiles del Repositorio. La
  // segunda pestaña, la lista de asistencia del evento, se hará después,
  // cuando Juan Pablo la pida. El QR de cada invitado se resuelve primero
  // en la lista de invitados del evento (por correo o por nombre) y, si no
  // está, se reconstruye desde el nombre; eso cubre los apellidos
  // compuestos, que la reconstrucción parte mal.
  
  // Personas externas (sin perfil en el Repositorio) para el evento.
  // Se guardan en este dispositivo para no perderlas al recargar.
  let externals = [];
  if (curEvent) externals = (curEvent.externals || []).slice();
  else { try { externals = JSON.parse(localStorage.getItem('torio_externos_v1') || '[]'); } catch (e) { externals = []; } }
  externals = (externals || []).filter(x => x && x.fn && x.ln);
  const saveExternals = () => {
    if (curEvent) { curEvent.externals = externals.map(x => ({ fn: x.fn, ln: x.ln, title: x.title || '', office: x.office || '', org: x.org || '', type: x.type || '', email: x.email || '', other: x.other || '', grupo: x.grupo || '' })); saveEvents(); }
    else { try { localStorage.setItem('torio_externos_v1', JSON.stringify(externals)); } catch (e) {} }
  };

  // Fila de matriz de una persona externa: las mismas 10 columnas. El QR
  // es el enlace de check-in del invitado, resuelto igual que para los
  // perfiles del Repositorio (primero en la lista del evento, si no desde
  // el nombre: ev|<apellido>-<nombre>).
  function externalRow(x) {
    return ['', x.fn, x.ln, x.title || '', x.office || '', x.org || '', x.type || '', x.email || '', x.other || '', qrUrl({ key: 'ex|ext', fn: x.fn, ln: x.ln }, x.email), x.grupo || ''];
  }

  function paintExternals() {
    const list = $('#exList');
    if (!externals.length) {
      list.innerHTML = '<p class="cempty">Todavía no hay personas externas. Agrégalas con el formulario de arriba.</p>';
      return;
    }
    const itemHtml = (x, i) =>
      '<div class="citem"><div class="cphx">' + esc(initials(x.fn + ' ' + x.ln)) + '</div>' +
      '<div class="cinfo"><b>' + esc(x.fn + ' ' + x.ln) + '</b><small>' + esc([x.title, x.org].filter(Boolean).join(' · ') || 'Persona externa') + '</small></div>' +
      '<button type="button" class="crm" data-i="' + i + '" aria-label="Quitar persona externa">✕</button></div>';
    // Grupos (24 nov 2026): las matrices importadas con la opción de aislar
    // se pintan bajo su propio encabezado, separadas del resto; el botón del
    // encabezado quita el grupo entero (dos toques, como «Eliminar evento»).
    // Sin ningún grupo, la lista se pinta plana, como siempre.
    const groups = [];
    externals.forEach((x, i) => {
      const g = x.grupo || '';
      let slot = null;
      for (const s of groups) if (s.name === g) { slot = s; break; }
      if (!slot) { slot = { name: g, idx: [] }; groups.push(slot); }
      slot.idx.push(i);
    });
    const anyGroup = groups.some(s => s.name);
    list.innerHTML = groups.map(s => {
      const head = anyGroup
        ? '<div class="evghead"><b>' + (s.name ? '📁 Grupo: ' + esc(s.name) : 'Sin grupo') + '</b><small>' + s.idx.length + ' persona(s)</small>' +
          (s.name ? '<button type="button" class="crm" data-g="' + esc(s.name) + '" aria-label="Quitar grupo">✕</button>' : '') + '</div>'
        : '';
      return head + s.idx.map(i => itemHtml(externals[i], i)).join('');
    }).join('');
    list.querySelectorAll('.crm[data-i]').forEach(b => b.addEventListener('click', () => {
      externals.splice(+b.dataset.i, 1);
      saveExternals(); paintWorkspace();
    }));
    list.querySelectorAll('.crm[data-g]').forEach(b => b.addEventListener('click', () => {
      if (!b.dataset.armed) { b.dataset.armed = '1'; b.classList.add('armed'); b.textContent = '¿Quitar el grupo?'; return; }
      const g = b.dataset.g;
      externals = externals.filter(x => (x.grupo || '') !== g);
      saveExternals(); paintWorkspace();
    }));
  }
  function paintEventoResumen() {
    const seen = new Set();
    const items = cart.map(x => PEOPLE.find(q => q.key === x.key)).filter(p => p && !seen.has(p.key) && seen.add(p.key));
    $('#evCartN').textContent = items.length + externals.length;
    const cl = $('#evCartList');
    cl.innerHTML = items.length
      ? items.map(p => '<div class="citem"><div class="cinfo"><b>' + esc(p.name) + '</b><small>' + esc(titleFor(p, uiLang) || p.org) + '</small></div></div>').join('')
      : '<p class="cempty">La carpeta está vacía. Abre un perfil y toca «Agregar a la carpeta», o activa el modo de selección con el botón de la carpeta con +.</p>';
  }
  // Repinta en vivo todo lo que depende de la carpeta y de los externos:
  // el contador del modal, la píldora del evento abierto, el botón del
  // menú «Eventos», las marcas «✓ En la carpeta» de las tarjetas y las
  // listas. Se llama después de CADA cambio (agregar/quitar por tarjeta,
  // desde el diálogo del perfil, formulario o archivo de externos,
  // vaciar carpeta o externos), para que ningún contador se quede viejo
  // hasta pulsar «Guardar evento». No guarda nada: los cambios se guardan
  // antes, con saveCart()/saveExternals().
  function paintWorkspace() {
    renderCart(); paintSelRows(); paintCartBtn(); paintExternals();
    paintEventoResumen(); paintOpenEvent(); paintEventosBtn();
  }
  // ---------- Modal del evento: crear, abrir, guardar, cerrar ----------
  // El modal trabaja sobre el espacio activo: el evento abierto o la
  // carpeta global (descarga rápida). Los campos de nombre, fecha y lugar
  // son los datos del evento y se guardan con él.
  function readEvFields() {
    return { name: $('#evName').value.trim(), date: $('#evDate').value || '', place: $('#evPlace').value.trim() };
  }
  function syncEvFieldsToEvent() {
    if (!curEvent) return;
    const f = readEvFields();
    curEvent.name = f.name; curEvent.date = f.date; curEvent.place = f.place;
    if (events.indexOf(curEvent) >= 0) { saveEvents(); paintEventosBtn(); paintOpenEvent(); }
    updateEvTitle();
  }
  function updateEvTitle() {
    $('#evTitle').textContent = (curEvent && events.indexOf(curEvent) >= 0 && curEvent.name) ? 'Evento: ' + curEvent.name : 'Crear evento';
  }
  function openEvModal() {
    if (curEvent) { $('#evName').value = curEvent.name || ''; $('#evDate').value = curEvent.date || ''; $('#evPlace').value = curEvent.place || ''; }
    else { $('#evName').value = ''; $('#evDate').value = ''; $('#evPlace').value = ''; }
    $('#evCloseEv').hidden = !(curEvent && events.indexOf(curEvent) >= 0);
    const del = $('#evDelete');
    del.hidden = !(curEvent && events.indexOf(curEvent) >= 0);
    del.dataset.armed = ''; del.classList.remove('armed'); del.textContent = '🗑️ Eliminar evento';
    updateEvTitle();
    paintEventoResumen();
    paintExternals();
    $('#evMsg').textContent = '';
    const a = $('#evDlA'); if (a) a.hidden = true;
    $('#evModal').hidden = false;
  }
  function openEventoNuevo() {
    draftPrev = { event: curEvent, cart: cart.slice(), externals: externals.slice() };
    curEvent = { id: newEvId(), name: '', date: '', place: '', guests: [], externals: [] };
    cart = []; externals = [];
    try { localStorage.removeItem('torio_evento_abierto_v1'); } catch (e) {}
    paintWorkspace();
    openEvModal();
  }
  function resolverBorrador() {
    if (!curEvent || events.indexOf(curEvent) >= 0) return;
    const f = readEvFields();
    if (f.name || cart.length || externals.length) {
      curEvent.name = f.name || 'Evento sin nombre'; curEvent.date = f.date; curEvent.place = f.place;
      events.push(curEvent); saveEvents();
    }
    if (draftPrev) { curEvent = draftPrev.event; cart = draftPrev.cart; externals = draftPrev.externals; draftPrev = null; }
    else curEvent = null;
    saveOpenEvent(); paintWorkspace();
  }
  function closeEvModal() {
    resolverBorrador();
    $('#evModal').hidden = true;
  }
  function guardarEvento() {
    const f = readEvFields();
    if (!f.name) { $('#evMsg').textContent = 'Ponle un nombre al evento antes de guardarlo.'; $('#evName').focus(); return; }
    if (!curEvent) {
      curEvent = { id: newEvId(), name: f.name, date: f.date, place: f.place, guests: cart.map(x => ({ key: x.key, lang: x.lang })), externals: externals.map(x => ({ fn: x.fn, ln: x.ln, title: x.title || '', office: x.office || '', org: x.org || '', type: x.type || '', email: x.email || '', other: x.other || '', grupo: x.grupo || '' })) };
      events.push(curEvent);
    } else {
      curEvent.name = f.name; curEvent.date = f.date; curEvent.place = f.place;
      if (events.indexOf(curEvent) < 0) events.push(curEvent);
    }
    saveEvents(); saveOpenEvent(); draftPrev = null;
    paintEventosBtn(); paintOpenEvent(); updateEvTitle();
    $('#evCloseEv').hidden = false;
    $('#evDelete').hidden = false;
    $('#evMsg').textContent = 'Evento guardado: ' + f.name + ' (' + eventGuestCount(curEvent) + ' invitados). Lo verás en el menú «Eventos».';
  }
  function cerrarEvento() {
    curEvent = null; draftPrev = null;
    saveOpenEvent();
    try { cart = JSON.parse(localStorage.getItem('torio_carpeta_v1') || '[]'); } catch (e) { cart = []; }
    cart = cart.filter(x => x && PEOPLE.some(p => p.key === x.key));
    try { externals = JSON.parse(localStorage.getItem('torio_externos_v1') || '[]'); } catch (e) { externals = []; }
    externals = (externals || []).filter(x => x && x.fn && x.ln);
    paintWorkspace();
    $('#evModal').hidden = true;
    $('#evMsg').textContent = '';
  }
  $('#evX').addEventListener('click', closeEvModal);
  $('#evModal').addEventListener('click', e => { if (e.target === $('#evModal')) closeEvModal(); });
  ['#evName', '#evDate', '#evPlace'].forEach(sel => $(sel).addEventListener('input', syncEvFieldsToEvent));
  $('#evSave').addEventListener('click', guardarEvento);
  $('#evCloseEv').addEventListener('click', cerrarEvento);
  $('#evDelete').addEventListener('click', () => {
    const b = $('#evDelete');
    if (!curEvent || events.indexOf(curEvent) < 0) return;
    // Confirmación en el propio botón (no el diálogo nativo confirm(),
    // que algunos navegadores suprimen sin dejar rastro).
    if (!b.dataset.armed) {
      b.dataset.armed = '1';
      b.classList.add('armed');
      b.textContent = '¿Eliminar «' + (curEvent.name || 'Evento sin nombre') + '»? Toca de nuevo';
      return;
    }
    const ev = curEvent;
    eliminarEvento(ev);
    closeEvModal();
  });
  $('#evListBtn').addEventListener('click', () => { closeEvModal(); openEvList(); });
  $('#exAdd').addEventListener('click', () => {
    const v = id => $(id).value.trim();
    const fn = v('#exFn'), ln = v('#exLn');
    const email = v('#exEmail');
    if (!fn || !ln) { $('#evMsg').textContent = 'Nombre y apellido son obligatorios para agregar una persona externa.'; return; }
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { $('#evMsg').textContent = 'Revisa el correo: no tiene formato válido.'; return; }
    externals.push({ fn, ln, title: v('#exTitle'), office: v('#exOffice'), org: v('#exOrg'), type: v('#exType'), email, other: v('#exOther') });
    saveExternals();
    ['#exFn', '#exLn', '#exTitle', '#exOffice', '#exOrg', '#exType', '#exEmail', '#exOther'].forEach(id => { $(id).value = ''; });
    $('#evMsg').textContent = 'Persona externa agregada: ' + fn + ' ' + ln + '.';
    paintWorkspace();
  });
  $('#evClear').addEventListener('click', () => {
    externals = []; saveExternals(); paintWorkspace();
    $('#evMsg').textContent = 'Personas externas vaciadas.';
  });
  // --- Invitados externos desde un archivo (.csv o .xlsx) ---
  // Columnas reconocidas (ES o EN): Nombre, Apellido, Cargo, Oficina,
  // Organización, Tipo, Correo, Otro contacto. Si la primera fila no trae
  // encabezados conocidos, se asume el orden de la matriz del Repositorio.
  function normHead(h) {
    return String(h || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z]+/g, ' ').trim();
  }
  function rowToExternal(cells, heads) {
    const pick = (...names) => {
      if (!heads) return '';
      for (const n of names) { const i = heads.indexOf(n); if (i >= 0 && cells[i]) return String(cells[i]).trim(); }
      return '';
    };
    let r;
    if (heads) {
      r = { fn: pick('nombre', 'name', 'first name'), ln: pick('apellido', 'last name', 'lastname'), title: pick('cargo', 'job title', 'title'), office: pick('oficina', 'office'), org: pick('organizacion', 'organization'), type: pick('tipo de organizacion', 'organization type', 'type'), email: pick('correo', 'e mail', 'email'), other: pick('otro contacto', 'other contact', 'other') };
    } else {
      r = { fn: cells[1] || '', ln: cells[2] || '', title: cells[3] || '', office: cells[4] || '', org: cells[5] || '', type: cells[6] || '', email: cells[7] || '', other: cells[8] || '' };
    }
    r.fn = String(r.fn || '').trim(); r.ln = String(r.ln || '').trim();
    if (!r.fn || !r.ln) return null;
    return r;
  }
  function parseCsv(txt) {
    const rows = []; let row = [], cur = '', q = false;
    for (let i = 0; i < txt.length; i++) {
      const c = txt[i];
      if (q) {
        if (c === '"') { if (txt[i + 1] === '"') { cur += '"'; i++; } else q = false; }
        else cur += c;
      } else if (c === '"') q = true;
      else if (c === ',') { row.push(cur); cur = ''; }
      else if (c === '\n' || c === '\r') { if (c === '\r' && txt[i + 1] === '\n') i++; row.push(cur); cur = ''; if (row.some(v => String(v).trim() !== '')) rows.push(row); row = []; }
      else cur += c;
    }
    if (cur !== '' || row.length) { row.push(cur); if (row.some(v => String(v).trim() !== '')) rows.push(row); }
    return rows;
  }
  function headsOf(firstRow) {
    const heads = firstRow.map(normHead);
    const known = ['nombre', 'apellido', 'cargo', 'oficina', 'organizacion', 'correo', 'name', 'last name', 'job title', 'office', 'organization', 'e mail', 'email'];
    return heads.some(h => known.indexOf(h) >= 0) ? heads : null;
  }
  async function parseXlsx(file) {
    const zip = await JSZip.loadAsync(file);
    const sheet = zip.file('xl/worksheets/sheet1.xml');
    if (!sheet) throw new Error('sin hoja');
    let shared = [];
    const ss = zip.file('xl/sharedStrings.xml');
    if (ss) {
      const doc = new DOMParser().parseFromString(await ss.async('string'), 'application/xml');
      shared = Array.prototype.map.call(doc.querySelectorAll('si'), function (si) { return si.textContent; });
    }
    const doc = new DOMParser().parseFromString(await sheet.async('string'), 'application/xml');
    const rows = [];
    doc.querySelectorAll('row').forEach(function (tr) {
      const cells = [];
      tr.querySelectorAll('c').forEach(function (c) {
        const t = c.getAttribute('t');
        const v = c.querySelector('v');
        const is = c.querySelector('is t');
        let val = '';
        if (t === 's' && v) val = shared[parseInt(v.textContent, 10)] || '';
        else if (is) val = is.textContent;
        else if (v) val = v.textContent;
        cells.push(val);
      });
      if (cells.some(function (v) { return String(v).trim() !== ''; })) rows.push(cells);
    });
    return rows;
  }
  function addExternalsFromRows(rows, fname) {
    if (!rows.length) { $('#exFileMsg').textContent = 'El archivo no trae filas con datos.'; return; }
    const heads = headsOf(rows[0]);
    const data = heads ? rows.slice(1) : rows;
    // Opción «Aislar esta matriz en un grupo nuevo» (24 nov 2026, orden de
    // Juan): si está marcada, TODAS las personas de esta matriz quedan con
    // el mismo `grupo` (el nombre escrito o, si va vacío, el del archivo) y
    // la lista de externos las pinta aisladas bajo su propio encabezado.
    const grpOn = !!($('#exGroupNew') && $('#exGroupNew').checked);
    const grpName = grpOn ? (($('#exGroupName').value || '').trim() || String(fname || 'Matriz').replace(/\.[^.]+$/, '')) : '';
    let added = 0, dup = 0;
    data.forEach(function (cells) {
      const x = rowToExternal(cells, heads);
      if (!x) return;
      const key = (x.email ? x.email.toLowerCase() : (x.fn + ' ' + x.ln).toLowerCase());
      const exists = externals.some(function (e) { return (e.email ? e.email.toLowerCase() : (e.fn + ' ' + e.ln).toLowerCase()) === key; });
      if (exists) { dup++; return; }
      if (grpName) x.grupo = grpName;
      externals.push(x); added++;
    });
    saveExternals(); paintWorkspace();
    $('#exFileMsg').textContent = added
      ? 'Archivo «' + fname + '»: ' + added + ' persona(s) externa(s) agregada(s)' + (grpName ? ' al grupo «' + grpName + '»' : '') + (dup ? ' (' + dup + ' ya estaban en la lista).' : '.')
      : 'El archivo no trajo personas nuevas (revisa que tenga Nombre y Apellido).';
  }
  $('#exFileBtn').addEventListener('click', () => $('#exFile').click());
  $('#exGroupNew').addEventListener('change', () => {
    const on = $('#exGroupNew').checked;
    $('#exGroupName').disabled = !on;
    if (on) $('#exGroupName').focus();
  });
  $('#exFile').addEventListener('change', async (e) => {
    const f = e.target.files && e.target.files[0];
    if (!f) return;
    $('#exFileMsg').textContent = 'Leyendo «' + f.name + '»…';
    try {
      const rows = /\.xlsx?$/i.test(f.name) ? await parseXlsx(f) : parseCsv(await f.text());
      addExternalsFromRows(rows, f.name);
    } catch (err) {
      $('#exFileMsg').textContent = 'No se pudo leer el archivo. Prueba con un .csv o un .xlsx con las columnas de la matriz.';
    }
    e.target.value = '';
  });
  $('#evInt').addEventListener('click', () => {
    $('#evModal').hidden = true;
    if (!selMode) $('#selFab').click();
  });
  $('#evExtBtn').addEventListener('click', () => {
    const sec = $('#exSec');
    if (sec && sec.scrollIntoView) sec.scrollIntoView({ behavior: 'smooth', block: 'start' });
    $('#exFile').click();
  });
  $('#evDl').addEventListener('click', async () => {
    syncEvFieldsToEvent();
    const name = $('#evName').value.trim();
    if (!name) { $('#evMsg').textContent = 'Ponle un nombre al evento antes de descargar la lista.'; $('#evName').focus(); return; }
    const seen = new Set();
    const items = cart.map(x => PEOPLE.find(q => q.key === x.key)).filter(p => p && !seen.has(p.key) && seen.add(p.key));
    const rows = items.map(p => matrixRow(p).concat('')).concat(externals.map(externalRow));
    if (!rows.length) { $('#evMsg').textContent = 'Selecciona al menos un perfil de la carpeta o agrega una persona externa.'; return; }
    $('#evMsg').textContent = 'Generando la matriz del evento…';
    try {
      const blob = await buildXlsx(rows, undefined, undefined, ['Prefix', 'Name', 'Last Name', 'Job Title', 'Office', 'Organization', 'Organization Type', 'E-mail', 'Teléfono', 'QR', 'Grupo']);
      const now = new Date(), p2 = n => String(n).padStart(2, '0');
      const slug = (slugTxt(name) || 'evento').replace(/-/g, '_');
      offerFile(blob, 'Matriz_Evento_' + slug + '_' + now.getFullYear() + p2(now.getMonth() + 1) + p2(now.getDate()) + '.xlsx', $('#evDlA'));
      $('#evMsg').textContent = 'Matriz del evento lista: ' + rows.length + ' personas (' + items.length + ' del Repositorio y ' + externals.length + ' externas), cada una con su QR generado en la descarga.';
    } catch (e) {
      $('#evMsg').textContent = 'No se pudo generar la matriz del evento.';
    }
  });

  // ---------- Menú «Eventos»: eventos guardados (abiertos) ----------
  // Cada evento muestra nombre, fecha, lugar y número de invitados
  // (perfiles del Repositorio + externos), actualizado con la lista
  // provisional del momento. «Abrir» carga el evento en el espacio de
  // trabajo para agregar o quitar invitados; «Eliminar» lo borra.
  function paintEventosBtn() {
    // 20 nov 2026 (orden de Juan): el botón pequeño «Eventos» se eliminó;
    // el contador de eventos guardados vive ahora en el subtítulo del
    // botón cuadrado grande «Eventos» (#tileEventos .tsub).
    const s = document.querySelector('#tileEventos .tsub');
    if (s) s.textContent = tx('Crear y gestionar eventos', 'Create and manage events') + (events.length ? ' (' + events.length + ')' : '');
  }
  function paintOpenEvent() {
    const pill = $('#evOpen');
    if (!pill) return;
    // Puerta privada (23 nov 2026): la píldora del evento abierto es
    // contenido de Eventos; oculta mientras la puerta esté cerrada.
    if (!privUnlocked()) { pill.hidden = true; pill.innerHTML = ''; return; }
    if (!curEvent || events.indexOf(curEvent) < 0) { pill.hidden = true; pill.innerHTML = ''; return; }
    const ev = curEvent;
    pill.hidden = false;
    pill.innerHTML = '📅 Evento abierto: <b>' + esc(ev.name || 'Evento sin nombre') + '</b>' +
      (ev.date ? ' · ' + esc(fmtEvDate(ev.date)) : '') +
      (ev.place ? ' · ' + esc(ev.place) : '') +
      ' · ' + eventGuestCount(ev) + ' invitados ' +
      '<button type="button" id="evOpenGo">Abrir lista</button>';
    const go = $('#evOpenGo');
    if (go) go.addEventListener('click', openEvModal);
  }
  // Borra el evento de verdad: de la lista guardada y, si era el abierto,
  // limpia el estado de evento abierto y devuelve el espacio de trabajo
  // a la carpeta global.
  function eliminarEvento(ev) {
    const wasOpen = curEvent === ev;
    if (wasOpen) curEvent = null;
    events = events.filter(x => x !== ev);
    saveEvents(); saveOpenEvent();
    if (wasOpen) {
      try { cart = JSON.parse(localStorage.getItem('torio_carpeta_v1') || '[]'); } catch (e) { cart = []; }
      cart = cart.filter(x => x && PEOPLE.some(p => p.key === x.key));
      try { externals = JSON.parse(localStorage.getItem('torio_externos_v1') || '[]'); } catch (e) { externals = []; }
      externals = (externals || []).filter(x => x && x.fn && x.ln);
    }
    paintWorkspace(); renderEvList();
    const m = $('#evListMsg'); if (m) m.textContent = 'Evento «' + (ev.name || 'Evento sin nombre') + '» eliminado.';
  }
  function renderEvList() {
    const list = $('#evList');
    if (!events.length) {
      list.innerHTML = '<p class="cempty">Todavía no hay eventos guardados. Crea uno desde el menú «Eventos» y guárdalo para seguir trabajando en él después.</p>';
      return;
    }
    const sorted = events.slice().sort((a, b) => String(a.date || '9999').localeCompare(String(b.date || '9999')) || String(a.name || '').localeCompare(String(b.name || '')));
    list.innerHTML = sorted.map(ev => {
      const open = curEvent === ev;
      return '<div class="citem evitem">' +
        '<div class="cinfo"><b>' + esc(ev.name || 'Evento sin nombre') + (open ? ' · abierto' : '') + '</b>' +
        '<small>' + esc([fmtEvDate(ev.date) || 'Sin fecha', ev.place || 'Sin lugar'].join(' · ')) + '</small>' +
        '<small>' + eventGuestCount(ev) + ' invitados</small></div>' +
        '<div class="evacts"><button type="button" class="p evopen" data-id="' + esc(ev.id) + '">Abrir</button>' +
        '<button type="button" class="evdel" data-id="' + esc(ev.id) + '">Eliminar</button></div></div>';
    }).join('');
    list.querySelectorAll('.evopen').forEach(b => b.addEventListener('click', () => {
      const ev = events.find(x => x.id === b.dataset.id);
      if (!ev) return;
      $('#evListModal').hidden = true;
      abrirEvento(ev);
    }));
    list.querySelectorAll('.evdel').forEach(b => b.addEventListener('click', () => {
      const ev = events.find(x => x.id === b.dataset.id);
      if (!ev) return;
      // Confirmación en la propia fila (no el diálogo nativo confirm(),
      // que algunos navegadores suprimen sin dejar rastro): el botón pasa
      // a preguntar «¿Eliminar?» con Sí / Cancelar.
      const acts = b.closest('.evacts');
      if (!acts) return;
      acts.innerHTML = '<span class="evdelq">¿Eliminar «' + esc(ev.name || 'Evento sin nombre') + '»?</span>' +
        '<button type="button" class="p evdely">Sí, eliminar</button>' +
        '<button type="button" class="evdeln">Cancelar</button>';
      acts.querySelector('.evdely').addEventListener('click', () => eliminarEvento(ev));
      acts.querySelector('.evdeln').addEventListener('click', renderEvList);
    }));
  }
  function abrirEvento(ev) {
    if (curEvent && events.indexOf(curEvent) < 0) {
      const f = readEvFields();
      if (f.name || cart.length || externals.length) {
        curEvent.name = f.name || 'Evento sin nombre'; curEvent.date = f.date; curEvent.place = f.place;
        events.push(curEvent); saveEvents();
      }
      draftPrev = null;
    }
    curEvent = ev;
    cart = (ev.guests || []).filter(x => x && PEOPLE.some(p => p.key === x.key)).slice();
    externals = (ev.externals || []).filter(x => x && x.fn && x.ln).slice();
    saveOpenEvent();
    paintWorkspace();
    openEvModal();
  }
  function openEvList() {
    renderEvList();
    $('#evListModal').hidden = false;
  }
  // El botón cuadrado grande «Eventos» (#tileEventos) ya lleva su propio
  // onclick a eventos.html; el botón pequeño #btnEventos se eliminó
  // 20 nov 2026 (orden de Juan).
  $('#evListX').addEventListener('click', () => { $('#evListModal').hidden = true; });
  $('#evListModal').addEventListener('click', e => { if (e.target === $('#evListModal')) $('#evListModal').hidden = true; });
  $('#evListNew').addEventListener('click', () => { $('#evListModal').hidden = true; if (curEvent) openEventoNuevo(); else openEvModal(); });

  // ---------- Matriz en Excel de las personas de la carpeta ----------
  // Siempre en inglés, con las 10 columnas del formato de Juan Pablo:
  // Prefix | Name | Last Name | Job Title | Office | Organization |
  // Organization Type | E-mail | Teléfono | QR
  // La última columna es el enlace del QR de check-in (se genera en cada
  // descarga a partir del nombre; no es la imagen del QR, que va en la
  // matriz definitiva del evento).
  const ORG_BY_TREE = {
    dod: 'Department of War', pol: 'Department of War', jcs: 'Department of War',
    dia: 'Department of War', army: 'Department of War', af: 'Department of War', navy: 'Department of War',
    state: 'Department of State', wha: 'Department of State', pm: 'Department of State', ct: 'Department of State',
    ds: 'Department of State', isn: 'Department of State', ads: 'Department of State', aukus: 'Department of State', inl: 'Department of State',
    odni: 'Office of the Director of National Intelligence', wh: 'The White House',
    ondcp: 'Office of National Drug Control Policy', cia: 'Central Intelligence Agency',
    doj: 'Department of Justice', fbi: 'Department of Justice', dea: 'Department of Justice',
    dhs: 'Department of Homeland Security', ice: 'Department of Homeland Security'
  };
  const TYPE_BY_CAT = { ejecutivo: 'U.S. Government', legislativo: 'Congress', judicial: 'U.S. Government', centros: 'Think Tank', academia: 'Academia', embajada: 'Diplomatic Missions', procolombia: 'Diplomatic Missions', consulado: 'Diplomatic Missions', mincomercio: 'Diplomatic Missions', otros: '' };
  const PREFIJO_CONOCIDO = { s3: 'Ms.', s4: 'Mr.', c1: 'Amb.', c2: 'Mr.', c3: 'Ms.', c4: 'Mr.', m1: 'Mr.', m3: 'Dr.', m4: 'Mr.', m5: 'Mr.', d20: 'Mr.', po20: 'Mr.' };
  const PREFIJO_EX = { beasley: 'Mr.', barbulescu: 'Ms.', kocheulov: 'Mr.', lee: 'Ms.', ormsby: 'Mr.', york: 'Mr.', fishman: 'Mr.', "algarra": 'Coronel', "vargas-cano": 'Coronel', "villa": 'Sargento Mayor de Comando', "diaz-irreno": 'Coronel', "cabrera": 'Capitán de Navío', "arias": 'Sargento Mayor de Comando', "lopez-duque": 'Coronel', "urrea": 'Coronel', "martinez-ossa": 'Mayor General', "morales": 'Coronel', "rincon": 'Coronel', "velasco-carabali": 'Sargento Mayor de Comando', "iregui": 'Capitán de Navío', "parra": 'Comisario', "peterson": 'Ms.', "madigan": 'Mr.', "hui": 'Mr.', "bodner": 'Ms.', "fuse": 'Ms.', "thomas": 'Ms.', "zegar": 'Ms.', "burgos": 'Ms.', "stackhouse": 'Mr.', "kitt": 'Ms.', "besosa": 'Mr.', "bello": 'Mr.', "wilson": 'Captain', "spalding": 'Lieutenant', "norkiewicz": 'Mr.', "jacquez": 'Ms.', "ortiz": 'Mr.', "cannavo": 'MS', "kroger": 'Mr.', "blasini": 'Ms.', "carrera": 'Ms.', "varela": 'Mr.', "auger": 'Ms.', "polga-hecimovich": 'Mr.', "arnold": 'Ms.', "meade": 'Ms.', "underwood": 'Mr.', "velasco": 'Mr.', "liberatori": 'Major General', "gorigoitia": 'Major General', "santamaria": 'General', "correa": 'Colonel', "skeete": 'Colonel', "diaz": 'Major General', "chini": 'Rear Admiral', "barros": 'Rear Admiral', "acevedo": 'Captain', "duarte": 'Rear Admiral', "rueda": 'Captain', "gavarrete": 'Colonel', "archila": 'Vice Admiral', "mejia": 'Colonel', "espinoza": 'Brigadier General', "angulo": 'Rear Admiral', "jessen": 'Commander', "tocci": 'Captain', "looman": 'Captain', "woolrich": 'Rear Admiral', "charpentier": 'Captain', "gore": 'Captain', "tremblay": 'Captain', "mugica": 'Captain', "ledridge": 'Captain', "griffin": 'Lieutenant', "gilbert": 'Lieutenant Colonel', "croker": 'Mr.', "chapman": 'Captain', "cbodner": 'Lieutenant Commander', "varona": 'Captain', "frost": 'Commodore', "ambrogi": 'Brigadier General', "santana": 'Colonel', "lopez": 'Major General', "camara": 'Major General', "vaca": 'Colonel', "grady": 'Lieutenant Commander', "roncone": 'Ms.', "rogers": 'Rep.', "jacobs": 'Rep.', "meeks": 'Rep.', "cornyn": 'Sen.', "kaine": 'Sen.', "crenshaw": 'Rep.', "bera": 'Rep.', "adrian-smith": 'Rep.', "moreno": 'Sen.', "diaz-balart": 'Rep.', "mora-lopez": 'Gen.', "arias-rodriguez": 'Gen.', "gonima-diaz-granados": 'Mr.', "diaz-tarud": 'Mr.', "bula-escobar": 'Mr.', "llorente": 'Ms.', "leon-leon": 'Mr.', "valencia-cossio": 'Mr.', "manrique": 'Ms.', "farnsworth": 'Mr.', "filipetti": 'Ms.', "mattingly": 'Mr.', "pfaffko": 'Ms.', "pacheco-diaz": 'Mr.', "fendley": 'Ms.', "feldman": 'Mr.', "alben": 'Ms.', "brumell": 'Ms.', "lundeberg": 'Ms.', "morley": 'Ms.', "johnson": 'Mr.', "ta": 'Mr.', "morvis": 'Ms.', "scheidler": 'Ms.', "metzger": 'Ms.', "brenholt": 'Ms.', "wailes": 'Mr.', "iregui-ortigoza": 'Ms.', "gazso": 'Mr.', "bagley": 'Ms.', "iwu": 'Mr.', "wiedis": 'Mr.', "coronado-diaz": 'Mr.' };
  const PREFIJO_CT = { feith: 'Mr.', fontaine: 'Mr.', restrepo: 'Mr.', billingslea: 'Mr.', chertoff: 'Mr.', mckinley: 'Mr.', boston: 'Mr.', pernin: 'Mr.', chorev: 'Mr.' , "shuldiner": 'Mr.', "barrero": 'Ms.'};
  const HON_RE = /^(Dr|Amb|Gen|Lt|Maj|Col|Capt|Cpt|Adm|VAdm|RAdm|Sgt|CMSgt|SMSgt|MSgt|Brig|Hon)\.$/;

  function splitName(p) {
    let name = String(p.name || '').trim();
    let prefix = '';
    if (p.key.indexOf('ex|') === 0) prefix = PREFIJO_EX[p.key.split('|')[1]] || '';
    else if (p.cat === 'ejecutivo') prefix = PREFIJO_CONOCIDO[p.key.split('|')[2]] || '';
    else if (p.cat === 'centros') prefix = PREFIJO_CT[p.key.split('|')[1]] || '';
    if (p.key.indexOf('ex|') === 0 && (p.fn || p.ln)) return { prefix, first: p.fn || '', last: p.ln || '' };
    const toks = name.split(/\s+/);
    const hon = [];
    while (toks.length > 1 && HON_RE.test(toks[0])) hon.push(toks.shift());
    if (hon.length) { name = toks.join(' '); if (!prefix) prefix = hon.join(' '); }
    if (!prefix && /ambassador/i.test(p.title_en || p.title || '')) prefix = 'Amb.';
    const parts = name.split(/\s+/).filter(Boolean);
    const last = parts.length > 1 ? parts.pop() : '';
    return { prefix, first: parts.join(' '), last };
  }

  // QR de check-in: enlace como texto a checkin.html con el ID del evento
  // (ev|<apellido>-<nombre>, el mismo esquema de la matriz definitiva del
  // evento). Se genera en cada descarga, sin guardarse en los datos; el QR
  // no lleva el token de personal. El ID se resuelve primero en la lista de
  // invitados de «Protegiendo las Américas» (por correo y, si no, por nombre
  // normalizado) y solo si no hay correspondencia se reconstruye desde el
  // nombre: eso cubre los apellidos compuestos, que la reconstrucción parte
  // mal (González Bogotá, Frazier Bearden, De Jesus Blasini).
  const CHECKIN_URL = 'https://juanbogotag-sketch.github.io/organigramas-dod-jcs/checkin.html?g=';
  // Invitados de «Protegiendo las Américas» (js/checkin.js GUESTS, 3 dic
  // 2026): [correo, nombre normalizado, id ev|]. 5 invitados no tienen
  // correo y se identifican solo por el nombre.
  const EV_GUESTS = [
  ["jgonzalez@colombiaemb.org", "juan pablo gonzalez bogota", "ev|gonzalez-bogota"],
  ["daniel.c.obrien@ustr.eop.gov", "daniel o'brien", "ev|o-brien-daniel"],
  ["raquel.r.silva@ustr.eop.gov", "raquel silva", "ev|silva-raquel"],
  ["julia.peterson@cbp.dhs.gov", "julia peterson", "ev|peterson-julia"],
  ["keith.madigan@cbp.dhs.gov", "keith madigan", "ev|madigan-keith"],
  ["james.klepek@usda.gov", "james klepek", "ev|klepek-james"],
  ["tyler.hubler@usda.gov", "tyler hubler", "ev|hubler-tyler"],
  ["sarah.r.hieskill@usda.gov", "sarah hieskill", "ev|hieskill-sarah"],
  ["michael.godley@trade.gov", "michael godley", "ev|godley-michael"],
  ["richard.stetson@trade.gov", "richard stetson", "ev|stetson-richard"],
  ["nelson.arboleda@hhs.gov", "nelson arboleda", "ev|arboleda-nelson"],
  ["mackenzie.klein@hhs.gov", "mackenzie klein", "ev|klein-mackenzie"],
  ["dewindtka@state.gov", "katrin dewindt", "ev|dewindt-katrin"],
  ["mickelsonde@state.gov", "daniel mickelson", "ev|mickelson-daniel"],
  ["julie.abraham@dot.gov", "july abraham", "ev|abraham-july"],
  ["marylisa.madell@dot.gov", "mary lisa madell", "ev|madell-mary-lisa"],
  ["contact-ilab@dol.gov", "lori frazier bearden", "ev|frazier-bearden-lori"],
  ["etapagemaster@dol.gov", "marek laco", "ev|laco-marek"],
  ["ociacongressionalnotification@dol.gov", "tim cummings", "ev|cummings-tim"],
  ["info@osha.gov", "david l. keeling", "ev|keeling-david-l"],
  ["", "benjamin demarzo", "ev|demarzo-benjamin"],
  ["", "ronald kurtz", "ev|kurtz-ronald"],
  ["", "claudette fernandez", "ev|fernandez-claudette"],
  ["", "todd richardson", "ev|richardson-todd"],
  ["jesse.ormsby@usdoj.gov", "jesse ormsby", "ev|ormsby-jesse"],
  ["ruxandra.barbulescu@usdoj.gov", "sandra barbulescu", "ev|barbulescu-sandra"],
  ["vladimir.kocheulov@usdoj.gov", "vladimir kocheulov", "ev|kocheulov-vladimir"],
  ["aaron.e.york@usdoj.gov", "aaron york", "ev|york-aaron"],
  ["courtney.lee2@usdoj.gov", "courtney lee", "ev|lee-courtney"],
  ["dennis.hui2@usdoj.gov", "dennis hui", "ev|hui-dennis"],
  ["john.a.beasley@usdoj.gov", "john beasley", "ev|beasley-john"],
  ["amy.bodner@usdoj.gov", "amy bodner", "ev|bodner-amy"],
  ["marisa.fuse@usdoj.gov", "marisa fuse", "ev|fuse-marisa"],
  ["clotilde.alexandra-estelle.thomas@usdoj.gov", "estelle thomas", "ev|thomas-estelle"],
  ["allison.zegar@usdoj.gov", "allison zegar", "ev|zegar-allison"],
  ["samantha.hollinshead@usdoj.gov", "samantha hollinshead", "ev|hollinshead-samantha"],
  ["isabella.burgos@usdoj.gov", "isabella burgos", "ev|burgos-isabella"],
  ["stackhouset@state.gov", "timothy stackhouse", "ev|stackhouse-timothy"],
  ["chase.l.boone.civ@mail.mil", "chase logan boone", "ev|boone-chase-logan"],
  ["ellen.e.kitt.civ@mail.mil", "ellen kit", "ev|kit-ellen"],
  ["miguel.a.besosa.ctr@mail.mil", "miguel besosa", "ev|besosa-miguel"],
  ["mauricio.bello@dodiis.mil", "mauricio bello", "ev|bello-mauricio"],
  ["joshua.b.wilson.mil@us.navy.mil", "joshua b. wilson", "ev|wilson-joshua-b"],
  ["luc.p.spalding.mil@us.navy.mil", "luc p. spalding.", "ev|spalding-luc-p"],
  ["dana.w.grady@uscg.mil", "dana w grady", "ev|grady-dana-w"],
  ["collin.norkiewicz@us.af.mil", "collin norkiewicz", "ev|norkiewicz-collin"],
  ["alissa.m.jacquez.civ@army.mil", "alissa m. jacquez", "ev|jacquez-alissa-m"],
  ["michael.c.ortiz@dea.gov", "michael ortiz", "ev|ortiz-michael"],
  ["nmcannavo@fbi.gov", "nicole cannavo", "ev|cannavo-nicole"],
  ["nita_v_lalla@ondcp.eop.gov", "nita l roncone", "ev|roncone-nita-l"],
  ["krogerkb@state.gov", "kaleb kroger", "ev|kroger-kaleb"],
  ["dejesusp@state.gov", "patricia de jesus blasini", "ev|de-jesus-blasini-patricia"],
  ["fishmanka@state.gov", "kyle fishman", "ev|fishman-kyle"],
  ["carreram2@state.gov", "madalen carrera", "ev|carrera-madalen"],
  ["", "juan varela", "ev|varela-juan"],
  ["klmeade@fbi.gov", "kathia l. meade", "ev|meade-kathia-l"],
  ["simon.velasco@hq.dhs.gov", "simon velasco", "ev|velasco-simon"],
  ["polgahec@usna.edu", "john polga-hecimovich", "ev|polga-hecimovich-john"],
  ["arnoldjm@state.gov", "jessica arnold", "ev|arnold-jessica"],
  ["jtunderwood@fbi.gov", "james underwood", "ev|underwood-james"],
  ];
  const EV_ID_BY_EMAIL = {};
  const EV_ID_BY_NAME = {};
  EV_GUESTS.forEach(g => { if (g[0]) EV_ID_BY_EMAIL[g[0]] = g[2]; EV_ID_BY_NAME[g[1]] = g[2]; });
  function evIdFor(name, email) {
    const em = String(email || '').trim().toLowerCase();
    if (em && EV_ID_BY_EMAIL[em]) return EV_ID_BY_EMAIL[em];
    const nm = norm(name || '').replace(/\s+/g, ' ').trim();
    if (nm && EV_ID_BY_NAME[nm]) return EV_ID_BY_NAME[nm];
    return '';
  }
  function slugTxt(s) {
    return String(s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
  }
  function qrUrl(p, email) {
    const s = splitName(p);
    if (!s.first || !s.last) return '';
    const id = evIdFor(s.first + ' ' + s.last, email);
    if (id) return CHECKIN_URL + id;
    return CHECKIN_URL + 'ev|' + slugTxt(s.last) + '-' + slugTxt(s.first);
  }

  function matrixRow(p) {
    const s = splitName(p);
    let office = '', org = '';
    const type = TYPE_BY_CAT[p.cat] || '';
    if (p.cat === 'ejecutivo') { office = p.org || ''; org = ORG_BY_TREE[p.orgId] || ''; }
    else if (p.cat === 'centros') { org = p.org || ''; }
    else { office = p.org || ''; org = p.org || ''; }
    let email = '';
    const other = [];
    const ct = contactOf(p);
    // La columna de correo solo se llena con la sesión privada iniciada
    // (30 nov 2026, orden de Juan); sin login el correo no sale en la matriz.
    if (ct) ct.forEach(r => {
      if (/@/.test(r.v)) { if (privUnlocked() && !email) email = r.v; }
      else other.push(r.v);
    });
    return [s.prefix, s.first, s.last, p.title_en || p.title || '', office, org, type, email, other.join(' · '), qrUrl(p, email)];
  }

  async function buildXlsx(rows, outType, sheet2, headX) {
    const xesc = s => String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
    const colL = i => String.fromCharCode(65 + i);
    const rowXml = (cells, r) => '<row r="' + r + '">' + cells.map((c, i) => '<c r="' + colL(i) + r + '" t="inlineStr"><is><t xml:space="preserve">' + xesc(c) + '</t></is></c>').join('') + '</row>';
    const head = headX || ['Prefix', 'Name', 'Last Name', 'Job Title', 'Office', 'Organization', 'Organization Type', 'E-mail', 'Teléfono', 'QR'];
    const sheetXml = (h, rs) => '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>' +
      '<worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><sheetData>' +
      rowXml(h, 1) + rs.map((r, i) => rowXml(r, i + 2)).join('') + '</sheetData></worksheet>';
    // Pestaña 1: la matriz. Pestaña 2 (opcional, para la lista de
    // asistencia que se hará después, cuando Juan Pablo la pida).
    const sheets = [{ name: 'Matriz', xml: sheetXml(head, rows) }];
    if (sheet2) sheets.push({ name: sheet2.name, xml: sheetXml(sheet2.head, sheet2.rows) });
    const z = new JSZip();
    const overrides = sheets.map((s, i) => '<Override PartName="/xl/worksheets/sheet' + (i + 1) + '.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>').join('');
    z.file('[Content_Types].xml', '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/>' + overrides + '</Types>');
    z.file('_rels/.rels', '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/></Relationships>');
    const sheetsXml = sheets.map((s, i) => '<sheet name="' + xesc(s.name) + '" sheetId="' + (i + 1) + '" r:id="rId' + (i + 1) + '"/>').join('');
    z.file('xl/workbook.xml', '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"><sheets>' + sheetsXml + '</sheets></workbook>');
    const relsXml = sheets.map((s, i) => '<Relationship Id="rId' + (i + 1) + '" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet' + (i + 1) + '.xml"/>').join('');
    z.file('xl/_rels/workbook.xml.rels', '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">' + relsXml + '</Relationships>');
    sheets.forEach((s, i) => z.file('xl/worksheets/sheet' + (i + 1) + '.xml', s.xml));
    return await z.generateAsync({ type: outType || 'blob', mimeType: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' });
  }
  renderCart();
  paintEventosBtn();
  paintOpenEvent();

  renderCats();

  // ---------- Paneles desplegables bajo los tiles (20 nov 2026, orden de Juan) ----------
  // Los cuatro tiles NO navegan: despliegan su interfaz justo debajo de la
  // fila de botones. Solo un panel abierto a la vez; pulsar el mismo tile
  // lo cierra. La fila de tiles queda siempre visible arriba.
  // El organigrama (15:15 EST, REVERSA la decisión de 14:59 EST de abrirlo
  // como página completa) también es panel: organigrama.html va en iframe.
  const PANEL_VIEWS = { perfiles: 'perfilesView', eventos: 'eventosView', publicaciones: 'publicacionesView', proyectos: 'proyectosView', organigrama: 'organigramaView', informes: 'informesView', alianzas: 'alianzasView' };
  const PANEL_TILES = { perfiles: 'tilePerfiles', eventos: 'tileEventos', publicaciones: 'tilePublicaciones', proyectos: 'tileProyectos', organigrama: 'tileOrg', informes: 'tileInformes', alianzas: 'tileAlianzas' };
  // Botones «Crear carpeta» (carpeta y selección rápida): visibles en
  // TODO el panel de Perfiles (inicio, categorías y buscador global);
  // solo se ocultan al cerrar el panel. (24 nov 2026: antes desaparecían
  // al entrar a una categoría, justo donde se seleccionan los perfiles.)
  function syncFabs() {
    const open = !$('#perfilesView').hidden;
    $('#cartFab').hidden = !open;
    $('#selFab').hidden = !open;
  }
  function sizeFrame(fr) {
    try {
      const doc = fr.contentDocument;
      if (!doc || fr.closest('.panelView').hidden) return;
      const h = Math.max(doc.documentElement.scrollHeight, doc.body ? doc.body.scrollHeight : 0);
      if (h > 100) fr.style.height = h + 'px';
    } catch (err) {}
  }
  // Ajustes de incrustado para los iframes (mismo origen): sin enlace
  // «volver» (llevaría a la misma página dentro del panel), enlaces a
  // página completa, y la puerta de registro ya resuelta en esta página.
  // #backRepo es el «Volver a Todo» del organigrama: también se oculta
  // dentro del panel, igual que .volver/.hlinks de los otros paneles.
  function frameTweaks(fr) {
    try {
      const doc = fr.contentDocument;
      if (!doc) return;
      const back = doc.querySelector('.volver, .hlinks, #backRepo');
      if (back) back.style.display = 'none';
      doc.querySelectorAll('a[href]').forEach(a => {
        const href = a.getAttribute('href') || '';
        if (!a.getAttribute('target') && !a.hasAttribute('download') &&
            !href.startsWith('#') && !href.startsWith('blob:') &&
            !href.startsWith('data:') && !href.startsWith('javascript:')) {
          a.setAttribute('target', '_top');
        }
      });
      const g = doc.getElementById('gate');
      if (g && localStorage.getItem('orgs_visitante')) g.hidden = true;
    } catch (err) {}
  }
  function setupPanelFrame(fr) {
    const go = () => {
      if (fr.dataset.ready) { frameTweaks(fr); sizeFrame(fr); return; }
      fr.dataset.ready = '1';
      frameTweaks(fr);
      sizeFrame(fr);
      // Reajustar tras interactuar dentro del iframe (navegación de semana,
      // filtros, búsqueda, subida): el contenido re-renderizado cambia de
      // alto y puede traer enlaces nuevos sin target.
      try {
        const doc = fr.contentDocument;
        if (doc) {
          doc.addEventListener('click', () => { frameTweaks(fr); setTimeout(() => sizeFrame(fr), 60); }, true);
          doc.addEventListener('input', () => setTimeout(() => sizeFrame(fr), 60));
        }
      } catch (err) {}
    };
    try {
      if (fr.contentDocument && fr.contentDocument.readyState === 'complete') go();
      else fr.addEventListener('load', go, { once: true });
    } catch (err) { fr.addEventListener('load', go, { once: true }); }
  }
  function showPanel(name) {
    // Puerta privada (23 nov 2026, orden de Juan): Eventos y
    // Publicaciones solo se abren tras entrar con contraseña; si no,
    // se pide la contraseña en vez de abrir el panel.
    if ((name === 'eventos' || name === 'publicaciones' || name === 'proyectos') && !privUnlocked()) { openPrivModal(); return; }
    const cur = ['perfiles', 'eventos', 'publicaciones', 'proyectos', 'organigrama', 'informes', 'alianzas'].find(k => !document.getElementById(PANEL_VIEWS[k]).hidden) || null;
    const next = (cur === name) ? null : name;
    ['perfiles', 'eventos', 'publicaciones', 'proyectos', 'organigrama', 'informes', 'alianzas'].forEach(k => {
      document.getElementById(PANEL_VIEWS[k]).hidden = (k !== next);
      document.getElementById(PANEL_TILES[k]).classList.toggle('on', k === next);
    });
    syncFabs();
    if (next) {
      const view = document.getElementById(PANEL_VIEWS[next]);
      if (next !== 'perfiles') {
        const fr = view.querySelector('iframe');
        if (fr) {
          setupPanelFrame(fr);
          requestAnimationFrame(() => sizeFrame(fr));
        }
      }
      view.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }
  $('#tilePerfiles').addEventListener('click', () => showPanel('perfiles'));
  $('#tileEventos').addEventListener('click', () => showPanel('eventos'));
  $('#tilePublicaciones').addEventListener('click', () => showPanel('publicaciones'));
  $('#tileProyectos').addEventListener('click', () => showPanel('proyectos'));
  $('#tileOrg').addEventListener('click', () => {
    const opening = $('#organigramaView').hidden;
    showPanel('organigrama');
    // Al abrir, simplemente «Escoge un país» con Estados Unidos y
    // Colombia: ninguna vista abierta ni selección recordada (bug
    // reportado en vivo 15 dic 2026: se abría directo el Senado).
    if (opening && !$('#organigramaView').hidden) showOrgChoice();
  });
  // Botón «Edificio Colombia, Washington D.C.» (2 dic 2026, orden de
  // Juan): abre directamente la categoría Embajada («Edificio Colombia»)
  // de Perfiles, con el personal de la Embajada en Washington D.C.
  $('#btnEdif').addEventListener('click', () => openCat('embajada'));

  // ---------- Organigrama Colombia (2 dic 2026, orden de Juan) ----------
  // Pestañas dentro del panel de Organigramas: Estados Unidos (el iframe
  // actual) y Colombia (botones de ministerios). Cada botón de ministerio
  // muestra «Próximamente» por ahora; el organigrama de datos de cada
  // ministerio queda para después (decisión de Juan 2 dic ~09:19 EST).
  const COL_MINISTERIOS = [
    { id: 'presidencia', es: 'Presidencia', en: 'Presidency' },
    { id: 'vicepresidencia', es: '↳ Vicepresidencia', en: '↳ Vice Presidency' },
    { id: 'minjusticia', es: 'MinJusticia', en: 'Ministry of Justice' },
    { id: 'mindefensa', es: 'MinDefensa', en: 'Ministry of Defense' },
    { id: 'mintrabajo', es: 'MinTrabajo', en: 'Ministry of Labor' },
    { id: 'mininterior', es: 'MinInterior', en: 'Ministry of the Interior' },
    { id: 'minrelaciones', es: 'MinRelaciones', en: 'Ministry of Foreign Affairs' },
    { id: 'minhacienda', es: 'MinHacienda', en: 'Ministry of Finance' },
    { id: 'minsalud', es: 'MinSalud', en: 'Ministry of Health' },
    { id: 'minenergia', es: 'MinEnergía', en: 'Ministry of Energy' },
    { id: 'mincomercio', es: 'MinComercio', en: 'Ministry of Commerce' },
    { id: 'mintic', es: 'MinTic', en: 'Ministry of ICT' },
    { id: 'mineducacion', es: 'MinEducación', en: 'Ministry of Education' },
    { id: 'mincultura', es: 'MinCultura', en: 'Ministry of Culture' },
    { id: 'minagricultura', es: 'MinAgricultura', en: 'Ministry of Agriculture' },
    { id: 'minambiente', es: 'MinAmbiente', en: 'Ministry of Environment' },
    { id: 'mintransporte', es: 'MinTransporte', en: 'Ministry of Transport' },
    { id: 'minvivienda', es: 'MinVivienda', en: 'Ministry of Housing' },
    { id: 'urnacristal', es: 'Urna de Cristal', en: 'Urna de Cristal' }
  ];
  let colMinSel = null; // id del ministerio con el mensaje «Próximamente» visible
  function colMinMsgText(m) { return tx('Organigrama de ' + m.es + ' — Próximamente', m.en + ' org chart — Coming soon'); }
  function paintColMin() {
    const grid = $('#colMinGrid');
    if (!grid) return;
    if (!grid.dataset.done) {
      grid.dataset.done = '1';
      COL_MINISTERIOS.forEach(m => {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'colmin-btn';
        b.dataset.mid = m.id;
        b.addEventListener('click', () => {
          colMinSel = m.id;
          paintColMin();
        });
        grid.appendChild(b);
      });
    }
    grid.querySelectorAll('.colmin-btn').forEach(b => {
      const m = COL_MINISTERIOS.find(x => x.id === b.dataset.mid);
      if (m) b.textContent = tx(m.es, m.en);
    });
    const msg = $('#colMinMsg'), vp = $('#colVP');
    if (colMinSel === 'vicepresidencia' || colMinSel === 'presidencia') { if (msg) msg.hidden = true; paintVP(); }
    else {
      if (vp) vp.hidden = true;
      if (colMinSel && msg) {
        const m = COL_MINISTERIOS.find(x => x.id === colMinSel);
        if (m) { msg.textContent = colMinMsgText(m); msg.hidden = false; }
      }
    }
  }
  // Vicepresidencia de Colombia: respuesta OFI26-00110834 al derecho de
  // petición EXT26-00211000 (Excel de dependencias + Decretos 2647 de 2022
  // y 1373 de 2026). Solo datos verificables de esa respuesta.
  function paintVP() {
    const vp = $('#colVP'); if (!vp) return;
    const card = (dep, depEn, name, role, roleEn, body, bodyEn, photo) =>
      '<div class="vp-card">' + (photo ? '<img class="vp-photo" src="' + photo + '" alt="' + name + '">' : '') + '<h4>' + tx(dep, depEn) + '</h4>' +
      (name ? '<p class="vp-role">' + name + ' · ' + tx(role, roleEn) + '</p>' : '') +
      tx(body, bodyEn).split('\n\n').map(x => '<p>' + x + '</p>').join('') + '</div>';
    vp.innerHTML =
      '<h3 class="vp-title">' + tx('Presidencia de la República → Vicepresidencia', 'Presidency of the Republic → Vice Presidency') + '</h3>' +
      '<p class="vp-sub">' + tx('No es una entidad con personería jurídica independiente: su estructura hace parte del Departamento Administrativo de la Presidencia de la República (DAPRE), según el Decreto 2647 de 2022, modificado por el Decreto 438 de 2024. Sin vacantes a la fecha de la respuesta (9 de diciembre de 2026).',
        'It is not an entity with independent legal personality: its structure is part of the Administrative Department of the Presidency of the Republic (DAPRE), under Decree 2647 of 2022, amended by Decree 438 of 2024. No vacancies as of the response date (December 9, 2026).') + '</p>' +
      '<div class="vp-tree">' +
      card('Despacho del Presidente de la República', 'Office of the President of the Republic', '', '', '',
        'Dependencia superior. El Presidente confía al Vicepresidente las misiones o encargos especiales (artículo 202 de la Constitución).',
        'Superior office. The President entrusts the Vice President with special missions or assignments (Article 202 of the Constitution).') +
      '<div class="vp-line"></div>' +
      card('Despacho del Vicepresidente de la República', 'Office of the Vice President of the Republic',
        'José Manuel Restrepo Abondano', 'Vicepresidente de la República, titular por elección popular, posesionado el 7 de agosto de 2026',
        'Vice President of the Republic, elected officeholder, took office on August 7, 2026',
        "José Manuel Restrepo Abondano (1970) es vicepresidente de la República de Colombia desde el 7 de agosto de 2026, como fórmula del presidente Abelardo de la Espriella para el periodo 2026-2030. Por el Decreto 1373 de 2026 coordina misiones de crecimiento económico, inversión, energía, talento para la inteligencia artificial y modernización del Estado, entre ellas Talento ColombIA, Misión Crecer y las Semanas Milagro, sin sustituir las competencias de los ministerios.\n\nEconomista y especialista en Finanzas de la Universidad del Rosario, tiene una maestría en Economía de la Escuela de Economía y Ciencia Política de Londres y un doctorado en Dirección de Instituciones de Educación Superior de la Universidad de Bath. Su trayectoria temprana combinó docencia universitaria y gestión pública: fue gerente de Planeación Financiera y Presupuesto del Fondo Nacional de Proyectos de Desarrollo (1997) e integró la sala institucional del Consejo Nacional de Aseguramiento de la Calidad de la Educación Superior.\n\nDedicó cerca de tres décadas a la educación superior. Fue rector de la Fundación Universitaria Empresarial de la Cámara de Comercio de Bogotá, vicerrector de la Universidad del Rosario, rector del Colegio de Estudios Superiores de Administración (2009-2014), donde también dictó macroeconomía, microeconomía y planeación y control de gestión, y rector de la Universidad del Rosario (2014-2018). Después del Gobierno volvió a la academia como rector de la Universidad EIA (2022-2026).\n\nEn el Gobierno de Iván Duque fue ministro de Comercio, Industria y Turismo (2018-2021), con la reactivación empresarial y turística tras la pandemia, y ministro de Hacienda y Crédito Público (2021-2022), etapa en la que lideró la recuperación económica posterior a la pandemia. En marzo de 2026 dejó la rectoría de la Universidad EIA para ser fórmula vicepresidencial y fue electo en la segunda vuelta del 21 de junio de 2026.",
        "José Manuel Restrepo Abondano (1970) has been Vice President of the Republic of Colombia since August 7, 2026, as President Abelardo de la Espriella's running mate for the 2026-2030 term. Under Decree 1373 of 2026, he coordinates missions on economic growth, investment, energy, talent for artificial intelligence, and State modernization, including Talento ColombIA, Misión Crecer, and the Semanas Milagro, without replacing the ministries' own responsibilities.\n\nAn economist and finance specialist from Universidad del Rosario, he holds a master's degree in Economics from the London School of Economics and Political Science and a doctorate in Higher Education Institution Management from the University of Bath. His early career combined university teaching and public management: he was Financial Planning and Budget Manager at the National Fund for Development Projects (1997) and served on the institutional chamber of the National Council for Quality Assurance in Higher Education.\n\nHe devoted nearly three decades to higher education. He was president of the Bogotá Chamber of Commerce's Fundación Universitaria Empresarial, vice president of Universidad del Rosario, president of the Colegio de Estudios Superiores de Administración (2009-2014), where he also taught macroeconomics, microeconomics, and management planning and control, and president of Universidad del Rosario (2014-2018). After leaving government, he returned to academia as president of Universidad EIA (2022-2026).\n\nUnder President Iván Duque, he served as Minister of Commerce, Industry and Tourism (2018-2021), leading business and tourism recovery after the pandemic, and as Minister of Finance and Public Credit (2021-2022), when he led the post-pandemic economic recovery. In March 2026, he left the presidency of Universidad EIA to become the vice-presidential running mate and was elected in the runoff of June 21, 2026.",
        "data:image/jpeg;base64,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") +
      '<div class="vp-line"></div><div class="vp-row">' +
      card('Oficina de Despacho de la Vicepresidencia de la República', 'Office of the Vice Presidency',
        'Juan Felipe Celia Maestre', 'Jefe de Oficina de Despacho (código 1176), titular de libre nombramiento y remoción',
        'Head of the Office (code 1176), freely appointed officeholder',
        "Juan Felipe Celia Maestre es jefe de la Oficina de Despacho de la Vicepresidencia de Colombia, según la respuesta oficial de diciembre de 2026. En la agenda pública del vicepresidente José Manuel Restrepo Abondano también ha sido identificado como asesor en energía, en septiembre de 2026, y como director de Proyectos Estratégicos de Energía, en octubre de 2026, en actividades con el sector de gas natural y en el clúster portuario y energético de Palermo, Magdalena.\n\nEn 2016 fue pasante del Adrienne Arsht Latin America Center del Atlantic Council; en 2017 era asistente de programa y en 2018, director asistente del centro, donde escribió sobre Colombia, Nicaragua, Guatemala y la política migratoria estadounidense. Después trabajó en el Ministerio de Hacienda y Crédito Público: en 2020 elaboró actos del Viceministerio Técnico y en 2021 participó en resoluciones sobre precios de combustibles; en junio de 2022 era asesor del despacho del ministro José Manuel Restrepo.\n\nEn abril de 2024 firmó, con otros autores, un ejercicio de análisis de políticas públicas de la Harvard Kennedy School sobre un modelo de cogobierno en Arizona. No consta en fuentes públicas confiables una fecha de posesión en la Vicepresidencia ni una biografía oficial con su formación completa, y tampoco se encontró un retrato oficial verificable para publicar junto a su ficha en el organigrama.",
        "Juan Felipe Celia Maestre is head of the Vice President's Office (Oficina de Despacho) in Colombia, according to the official response issued in December 2026. In Vice President José Manuel Restrepo Abondano's public agenda, he has also been identified as an energy adviser, in September 2026, and as director of Strategic Energy Projects, in October 2026, during activities with the natural gas sector and at the Palermo port and energy cluster in Magdalena.\n\nIn 2016, he was an intern at the Atlantic Council's Adrienne Arsht Latin America Center; in 2017, he was a program assistant, and in 2018, an assistant director of the center, where he wrote about Colombia, Nicaragua, Guatemala, and United States immigration policy. He later worked at the Ministry of Finance and Public Credit: in 2020, he drafted acts for the Technical Vice Ministry, in 2021, he took part in fuel-price resolutions, and in June 2022, he was an adviser in Minister José Manuel Restrepo's office.\n\nIn April 2024, he co-authored a Harvard Kennedy School policy analysis exercise on a co-governance model in Arizona. Reliable public sources do not state a date on which he took office at the Vice Presidency or provide an official biography setting out his full education, and no verifiable official portrait was found to publish alongside his entry in the organizational chart.") +
      card('Dirección de Proyectos Especiales', 'Special Projects Directorate',
        'Andrea Catalina Lasso Ruales', 'Directora de Proyectos Especiales (código 1131), titular de libre nombramiento y remoción',
        'Director of Special Projects (code 1131), freely appointed officeholder',
        "Andrea Catalina Lasso Ruales es directora de Proyectos Especiales de la Vicepresidencia de Colombia, dependencia adscrita al Departamento Administrativo de la Presidencia de la República. Fue nombrada mediante el Decreto 1325 del 26 de agosto de 2026, con efectos desde esa fecha, según el Diario Oficial de ese día. El directorio oficial del Departamento Administrativo de la Presidencia la lista como titular de la Dirección, con sede en la Vicepresidencia en Bogotá.\n\nEs abogada y magíster en Derecho Administrativo de la Universidad del Rosario; su tesis de maestría, presentada en 2018, estudió la contratación pública sostenible en Colombia. Findeter registra, sin fechas, su trabajo como abogada del Instituto de Seguros Sociales y como directora jurídica de Consulting Net S.A.S., Tivit Colombia S.A.S. y de la Universidad del Rosario, además de asesorías al Departamento Administrativo de la Presidencia y al Departamento Administrativo Nacional de Estadística.\n\nEn 2019 era jefe de la Oficina Asesora Jurídica del Ministerio de Comercio, Industria y Turismo, y en abril de 2021 constaba como asesora del despacho del ministro José Manuel Restrepo y delegada suya ante el Comité de Género sectorial. Desde el 30 de agosto de 2022 figura como miembro independiente principal de segunda línea en la junta de Findeter, según la ficha oficial de esa entidad.",
        "Andrea Catalina Lasso Ruales is Director of Special Projects of the Vice Presidency of Colombia, an office attached to the Administrative Department of the Presidency of the Republic. She was appointed by Decree 1325 of August 26, 2026, effective that same date, according to that day's Official Gazette. The official directory of the Administrative Department of the Presidency lists her as head of the Directorate, based at the Vice Presidency in Bogotá.\n\nShe is a lawyer with a master's degree in Administrative Law from Universidad del Rosario; her master's thesis, presented in 2018, examined sustainable public procurement in Colombia. Findeter records, without dates, her work as a lawyer for the Social Security Institute and as legal director of Consulting Net S.A.S., Tivit Colombia S.A.S., and Universidad del Rosario, as well as advisory roles at the Administrative Department of the Presidency and the National Administrative Department of Statistics.\n\nIn 2019, she was head of the Legal Advisory Office of the Ministry of Commerce, Industry and Tourism, and in April 2021 she was serving as an adviser in Minister José Manuel Restrepo's office and as his delegate to the sector's Gender Committee. Since August 30, 2022, she has been listed as an independent second-line principal board member at Findeter, according to that institution's official profile.") +
      '</div></div>' +
      '<div class="vp-missions"><h4>' + tx('Misiones del Vicepresidente (Decreto 1373 del 9 de septiembre de 2026)', 'Missions of the Vice President (Decree 1373 of September 9, 2026)') + '</h4>' +
      '<p>' + tx('Misión general: coordinación interinstitucional e intersectorial de iniciativas de interés nacional en transformación del Estado, educación, recursos estratégicos, seguridad energética, crecimiento económico, competitividad, productividad, estabilidad macroeconómica, inversión nacional y extranjera e inserción estratégica de Colombia en el contexto internacional, sin sustituir ni subordinar las competencias de las entidades.',
        'General mission: inter-institutional and intersectoral coordination of national-interest initiatives on State transformation, education, strategic resources, energy security, economic growth, competitiveness, productivity, macroeconomic stability, domestic and foreign investment, and Colombia strategic insertion in the international context, without replacing or subordinating agency competencies.') + '</p><ul>' +
      '<li>' + tx('Estrategia Talento ColombiA: cerrar la brecha entre formación del talento humano, economía del conocimiento, inteligencia artificial, tecnologías y exportación de servicios.', 'Talento ColombiA Strategy: closing the gap between human-talent training, the knowledge economy, artificial intelligence, technologies, and services exports.') + '</li>' +
      '<li>' + tx('Modernización, simplificación e interoperabilidad del Estado: Estado inteligente y sin barreras, con inteligencia artificial, analítica de datos y gestión basada en evidencia.', 'Modernization, simplification, and interoperability of the State: a smart, barrier-free State using artificial intelligence, data analytics, and evidence-based management.') + '</li>' +
      '<li>' + tx('Recursos estratégicos: generación y transmisión de energía, hidrocarburos, minerales críticos y energías renovables.', 'Strategic resources: energy generation and transmission, hydrocarbons, critical minerals, and renewable energy.') + '</li>' +
      '<li>' + tx('Inversiones estratégicas y Proyectos de Interés Nacional Estratégico (PINES), internacionalización de la economía y Semanas de Inversión «Semanas Milagro».', 'Strategic investment and Projects of National Strategic Interest (PINES), internationalization of the economy, and Investment Weeks (Milagro Weeks).') + '</li>' +
      '<li>' + tx('Productividad, competitividad, agroindustria, innovación financiera, estabilidad macroeconómica y crecimiento económico.', 'Productivity, competitiveness, agro-industry, financial innovation, macroeconomic stability, and economic growth.') + '</li></ul></div>' +
      '<p class="vp-src">' + tx('Fuente: respuesta oficial OFI26-00110834 del 9 de diciembre de 2026 al derecho de petición EXT26-00211000, Excel de dependencias de la Vicepresidencia, Decretos 2647 de 2022, 1325 y 1373 de 2026, directorio del DAPRE, Findeter, ministerios de Hacienda y Comercio, Atlantic Council, Presidencia, Ministerio de Ciencia, INALDE, Inter-American Dialogue y Concordia. Foto: INALDE Business School.',
        'Source: official response OFI26-00110834 of December 9, 2026 to petition EXT26-00211000, Vice Presidency dependencies spreadsheet, Decrees 2647 of 2022 and 1325 and 1373 of 2026, DAPRE directory, Findeter, Ministries of Finance and Commerce, Atlantic Council, Presidency, Ministry of Science, INALDE, Inter-American Dialogue, and Concordia. Photo: INALDE Business School.') + '</p>';
    vp.hidden = false;
  }
  // United States tiene dos subbotones (15 dic 2026, orden de Juan):
  // «Org Chart» (el organigrama actual) y «Senate» (los 100 senadores,
  // liderazgo primero y luego por estado; cada tarjeta abre su perfil).
  let usSub = 'chart';
  const SEN_STATES = { AL:'Alabama', AK:'Alaska', AZ:'Arizona', AR:'Arkansas', CA:'California', CO:'Colorado', CT:'Connecticut', DE:'Delaware', FL:'Florida', GA:'Georgia', HI:'Hawaii', ID:'Idaho', IL:'Illinois', IN:'Indiana', IA:'Iowa', KS:'Kansas', KY:'Kentucky', LA:'Louisiana', ME:'Maine', MD:'Maryland', MA:'Massachusetts', MI:'Michigan', MN:'Minnesota', MS:'Mississippi', MO:'Missouri', MT:'Montana', NE:'Nebraska', NV:'Nevada', NH:'New Hampshire', NJ:'New Jersey', NM:'New Mexico', NY:'New York', NC:'North Carolina', ND:'North Dakota', OH:'Ohio', OK:'Oklahoma', OR:'Oregon', PA:'Pennsylvania', RI:'Rhode Island', SC:'South Carolina', SD:'South Dakota', TN:'Tennessee', TX:'Texas', UT:'Utah', VT:'Vermont', VA:'Virginia', WA:'Washington', WV:'West Virginia', WI:'Wisconsin', WY:'Wyoming' };
  // Hemiciclo del Senado (15 dic 2026, orden de Juan): ilustración con
  // los 100 puestos en punticos (referencia suya: arcos, azul a la
  // izquierda y rojo a la derecha; fondo y resto en el estilo de la
  // página). Los perfiles como lista quedan en Perfiles → Poder
  // Legislativo; aquí cada puesto abre una nube con foto, estado, rol
  // y botones «Ver o descargar perfil» y «Ver comité».
  // Comités permanentes por id de senador (asignaciones oficiales,
  // Senate Calendars 1 dic 2026; Brown y Hern asumieron después).
  const SEN_COMITES = {"grassley":["Agriculture, Nutrition, and Forestry","Budget","Finance","Judiciary"],"thune":["Agriculture, Nutrition, and Forestry","Commerce, Science, and Transportation","Finance"],"schumer":["Rules and Administration"],"john-barrasso":["Energy and Natural Resources","Finance","Foreign Relations"],"durbin":["Agriculture, Nutrition, and Forestry","Appropriations","Judiciary"],"patty-murray":["Appropriations","Budget","Health, Education, Labor, and Pensions","Veterans' Affairs"],"tuberville":["Agriculture, Nutrition, and Forestry","Armed Services","Health, Education, Labor, and Pensions","Veterans' Affairs"],"britt":["Appropriations","Banking, Housing, and Urban Affairs","Judiciary","Rules and Administration"],"murkowski":["Appropriations","Energy and Natural Resources","Health, Education, Labor, and Pensions"],"sullivan":["Armed Services","Commerce, Science, and Transportation","Environment and Public Works","Veterans' Affairs"],"kelly":["Armed Services","Environment and Public Works"],"gallego":["Banking, Housing, and Urban Affairs","Energy and Natural Resources","Homeland Security and Governmental Affairs","Veterans' Affairs"],"boozman":["Agriculture, Nutrition, and Forestry","Appropriations","Environment and Public Works","Rules and Administration","Veterans' Affairs"],"cotton":["Armed Services","Energy and Natural Resources"],"padilla":["Budget","Energy and Natural Resources","Environment and Public Works","Judiciary","Rules and Administration"],"schiff":["Agriculture, Nutrition, and Forestry","Environment and Public Works","Judiciary","Small Business and Entrepreneurship"],"bennet":["Agriculture, Nutrition, and Forestry","Finance","Rules and Administration"],"hickenlooper":["Commerce, Science, and Transportation","Energy and Natural Resources","Health, Education, Labor, and Pensions","Small Business and Entrepreneurship"],"blumenthal":["Armed Services","Homeland Security and Governmental Affairs","Judiciary","Veterans' Affairs"],"murphy":["Appropriations","Foreign Relations","Health, Education, Labor, and Pensions"],"coons":["Appropriations","Foreign Relations","Judiciary","Small Business and Entrepreneurship"],"bluntrochester":["Banking, Housing, and Urban Affairs","Commerce, Science, and Transportation","Environment and Public Works","Health, Education, Labor, and Pensions"],"rick-scott":["Armed Services","Budget","Foreign Relations","Homeland Security and Governmental Affairs"],"moody":["Armed Services","Health, Education, Labor, and Pensions","Homeland Security and Governmental Affairs","Judiciary"],"ossoff":["Appropriations","Rules and Administration"],"warnock":["Agriculture, Nutrition, and Forestry","Banking, Housing, and Urban Affairs","Finance"],"schatz":["Appropriations","Commerce, Science, and Transportation","Foreign Relations"],"hirono":["Armed Services","Energy and Natural Resources","Judiciary","Small Business and Entrepreneurship","Veterans' Affairs"],"crapo":["Banking, Housing, and Urban Affairs","Budget","Finance"],"risch":["Energy and Natural Resources","Foreign Relations","Small Business and Entrepreneurship"],"duckworth":["Armed Services","Commerce, Science, and Transportation","Foreign Relations","Veterans' Affairs"],"young":["Commerce, Science, and Transportation","Finance","Small Business and Entrepreneurship"],"banks":["Armed Services","Banking, Housing, and Urban Affairs","Health, Education, Labor, and Pensions","Veterans' Affairs"],"ernst":["Agriculture, Nutrition, and Forestry","Armed Services","Homeland Security and Governmental Affairs","Small Business and Entrepreneurship"],"moran":["Agriculture, Nutrition, and Forestry","Appropriations","Commerce, Science, and Transportation","Veterans' Affairs"],"marshall":["Agriculture, Nutrition, and Forestry","Budget","Finance","Health, Education, Labor, and Pensions"],"mcconnell":["Agriculture, Nutrition, and Forestry","Appropriations","Rules and Administration"],"paul":["Foreign Relations","Health, Education, Labor, and Pensions","Homeland Security and Governmental Affairs","Small Business and Entrepreneurship"],"cassidy":["Energy and Natural Resources","Finance","Health, Education, Labor, and Pensions","Veterans' Affairs"],"kennedy":["Appropriations","Banking, Housing, and Urban Affairs","Budget","Judiciary"],"collins":["Appropriations","Health, Education, Labor, and Pensions"],"king":["Armed Services","Energy and Natural Resources","Veterans' Affairs"],"vanhollen":["Appropriations","Banking, Housing, and Urban Affairs","Budget","Foreign Relations"],"alsobrooks":["Banking, Housing, and Urban Affairs","Environment and Public Works","Health, Education, Labor, and Pensions"],"elizabeth-warren":["Armed Services","Banking, Housing, and Urban Affairs","Finance"],"ed-markey":["Commerce, Science, and Transportation","Environment and Public Works","Health, Education, Labor, and Pensions","Small Business and Entrepreneurship"],"gary-peters":["Appropriations","Armed Services","Commerce, Science, and Transportation","Homeland Security and Governmental Affairs"],"elissa-slotkin":["Agriculture, Nutrition, and Forestry","Armed Services","Homeland Security and Governmental Affairs","Veterans' Affairs"],"amy-klobuchar":["Agriculture, Nutrition, and Forestry","Commerce, Science, and Transportation","Judiciary","Rules and Administration"],"tina-smith":["Agriculture, Nutrition, and Forestry","Banking, Housing, and Urban Affairs","Finance"],"cindy-hyde-smith":["Agriculture, Nutrition, and Forestry","Appropriations","Energy and Natural Resources","Rules and Administration"],"wicker":["Armed Services","Commerce, Science, and Transportation","Environment and Public Works","Rules and Administration"],"josh-hawley":["Health, Education, Labor, and Pensions","Homeland Security and Governmental Affairs","Judiciary","Small Business and Entrepreneurship"],"eric-schmitt":["Armed Services","Commerce, Science, and Transportation","Judiciary"],"steve-daines":["Energy and Natural Resources","Finance","Foreign Relations"],"tim-sheehy":["Armed Services","Commerce, Science, and Transportation","Veterans' Affairs"],"deb-fischer":["Agriculture, Nutrition, and Forestry","Appropriations","Armed Services","Commerce, Science, and Transportation","Rules and Administration"],"ricketts":["Banking, Housing, and Urban Affairs","Budget","Environment and Public Works","Foreign Relations"],"catherine-cortez-masto":["Banking, Housing, and Urban Affairs","Energy and Natural Resources","Finance"],"jacky-rosen":["Armed Services","Commerce, Science, and Transportation","Foreign Relations","Small Business and Entrepreneurship"],"jeanne-shaheen":["Appropriations","Armed Services","Foreign Relations","Small Business and Entrepreneurship"],"maggie-hassan":["Finance","Health, Education, Labor, and Pensions","Homeland Security and Governmental Affairs","Veterans' Affairs"],"cory-booker":["Agriculture, Nutrition, and Forestry","Foreign Relations","Judiciary","Small Business and Entrepreneurship"],"andy-kim":["Banking, Housing, and Urban Affairs","Commerce, Science, and Transportation","Health, Education, Labor, and Pensions","Homeland Security and Governmental Affairs"],"martin-heinrich":["Appropriations","Energy and Natural Resources"],"gillibrand":["Appropriations","Armed Services"],"tillis":["Banking, Housing, and Urban Affairs","Finance","Judiciary","Veterans' Affairs"],"budd":["Armed Services","Commerce, Science, and Transportation","Small Business and Entrepreneurship"],"hoeven":["Agriculture, Nutrition, and Forestry","Appropriations","Energy and Natural Resources"],"cramer":["Armed Services","Banking, Housing, and Urban Affairs","Environment and Public Works","Veterans' Affairs"],"moreno":["Banking, Housing, and Urban Affairs","Budget","Commerce, Science, and Transportation","Homeland Security and Governmental Affairs"],"lankford":["Finance","Homeland Security and Governmental Affairs"],"wyden":["Budget","Energy and Natural Resources","Finance"],"merkley":["Appropriations","Budget","Environment and Public Works","Foreign Relations","Rules and Administration"],"fetterman":["Agriculture, Nutrition, and Forestry","Commerce, Science, and Transportation","Homeland Security and Governmental Affairs"],"mccormick":["Banking, Housing, and Urban Affairs","Energy and Natural Resources","Foreign Relations"],"reed":["Appropriations","Armed Services","Banking, Housing, and Urban Affairs"],"whitehouse":["Budget","Environment and Public Works","Finance","Judiciary"],"tim-scott":["Banking, Housing, and Urban Affairs","Finance","Health, Education, Labor, and Pensions","Small Business and Entrepreneurship"],"graham":["Appropriations","Budget","Environment and Public Works","Judiciary"],"rounds":["Appropriations","Armed Services","Banking, Housing, and Urban Affairs"],"blackburn":["Commerce, Science, and Transportation","Finance","Judiciary","Veterans' Affairs"],"hagerty":["Appropriations","Banking, Housing, and Urban Affairs","Foreign Relations","Rules and Administration"],"ted-cruz":["Commerce, Science, and Transportation","Foreign Relations","Judiciary","Rules and Administration"],"cornyn":["Budget","Finance","Foreign Relations","Judiciary"],"mike-lee":["Budget","Energy and Natural Resources","Foreign Relations","Judiciary"],"john-curtis":["Commerce, Science, and Transportation","Environment and Public Works","Foreign Relations","Small Business and Entrepreneurship"],"bernie-sanders":["Budget","Environment and Public Works","Finance","Health, Education, Labor, and Pensions","Veterans' Affairs"],"peter-welch":["Agriculture, Nutrition, and Forestry","Finance","Judiciary","Rules and Administration"],"warner":["Banking, Housing, and Urban Affairs","Budget","Finance","Rules and Administration"],"kaine":["Armed Services","Budget","Foreign Relations","Health, Education, Labor, and Pensions"],"maria-cantwell":["Commerce, Science, and Transportation","Energy and Natural Resources","Finance","Small Business and Entrepreneurship"],"shelley-moore-capito":["Appropriations","Commerce, Science, and Transportation","Environment and Public Works","Rules and Administration"],"jim-justice":["Agriculture, Nutrition, and Forestry","Energy and Natural Resources","Small Business and Entrepreneurship"],"ron-johnson":["Budget","Finance","Homeland Security and Governmental Affairs"],"tammy-baldwin":["Appropriations","Commerce, Science, and Transportation","Health, Education, Labor, and Pensions"],"cynthia-lummis":["Banking, Housing, and Urban Affairs","Commerce, Science, and Transportation","Environment and Public Works"],"ben-ray-lujan":["Agriculture, Nutrition, and Forestry","Budget","Commerce, Science, and Transportation","Finance"]};
  const SEN_COM_ES = {
    'Agriculture, Nutrition, and Forestry': 'Agricultura, Nutrición y Silvicultura',
    'Appropriations': 'Asignaciones',
    'Armed Services': 'Servicios Armados',
    'Banking, Housing, and Urban Affairs': 'Banca, Vivienda y Asuntos Urbanos',
    'Budget': 'Presupuesto',
    'Commerce, Science, and Transportation': 'Comercio, Ciencia y Transporte',
    'Energy and Natural Resources': 'Energía y Recursos Naturales',
    'Environment and Public Works': 'Medio Ambiente y Obras Públicas',
    'Finance': 'Finanzas',
    'Foreign Relations': 'Relaciones Exteriores',
    'Health, Education, Labor, and Pensions': 'Salud, Educación, Trabajo y Pensiones',
    'Homeland Security and Governmental Affairs': 'Seguridad Nacional y Asuntos Gubernamentales',
    'Judiciary': 'Judicial',
    'Rules and Administration': 'Reglas y Administración',
    'Small Business and Entrepreneurship': 'Pequeñas Empresas y Emprendimiento',
    "Veterans' Affairs": 'Asuntos de Veteranos'
  };
  let senMode = 'hoy'; // 'hoy' vigente 15 dic 2026 | 'ene' desde 3 ene 2027
  // Salientes el 3 ene 2027 (reemplazados por los electos del 3 nov 2026;
  // 9 escaños volteados R→D: AK NC SC IA KS ME MS OH TX).
  const SEN_OUT_2027 = ['tuberville','sullivan','durbin','ernst','marshall','mcconnell',
    'cassidy','collins','gary-peters','tina-smith','cindy-hyde-smith','steve-daines',
    'jeanne-shaheen','tillis','graham','cornyn','cynthia-lummis'];
  let senCloudKey = null;
  let senFadeTimer = null, senPinned = false;

  // Comités permanentes (15 dic 2026, orden de Juan): botón
  // «Comités/Committees» dentro de Senado y Cámara con presidente,
  // miembro de mayor rango (ranking) y miembros enlazando a perfiles.
  // Coordinado con el interruptor de periodo: las asignaciones del
  // 120.º Congreso (desde el 3 ene 2027) aún no están publicadas, así
  // que en ese modo se avisa y se muestra la composición vigente
  // (119.º Congreso). Presidentes/ranking verificados en senate.gov y
  // lista oficial del Clerk (3 dic 2026).
  const SEN_STANDING = [
    ['Agriculture, Nutrition, and Forestry', 'boozman', 'amy-klobuchar'],
    ['Appropriations', 'collins', 'patty-murray'],
    ['Armed Services', 'wicker', 'reed'],
    ['Banking, Housing, and Urban Affairs', 'tim-scott', 'elizabeth-warren'],
    ['Budget', 'ron-johnson', 'merkley'],
    ['Commerce, Science, and Transportation', 'ted-cruz', 'maria-cantwell'],
    ['Energy and Natural Resources', 'john-barrasso', 'martin-heinrich'],
    ['Environment and Public Works', 'shelley-moore-capito', 'whitehouse'],
    ['Finance', 'crapo', 'wyden'],
    ['Foreign Relations', 'risch', 'jeanne-shaheen'],
    ['Health, Education, Labor, and Pensions', 'cassidy', 'bernie-sanders'],
    ['Homeland Security and Governmental Affairs', 'paul', 'gary-peters'],
    ['Judiciary', 'grassley', 'durbin'],
    ['Rules and Administration', 'mcconnell', 'padilla'],
    ['Small Business and Entrepreneurship', 'ernst', 'ed-markey'],
    ["Veterans' Affairs", 'moran', 'blumenthal']
  ];
  const HOU_STANDING = [
    ['Agriculture', 'glenn-thompson', 'angie-craig'],
    ['Appropriations', 'tom-cole', 'rosa-l-delauro'],
    ['Armed Services', 'rogers', 'adam-smith'],
    ['Budget', 'jodey-c-arrington', 'brendan-f-boyle'],
    ['Education and Workforce', 'tim-walberg', 'robert-c-bobby-scott'],
    ['Energy and Commerce', 'brett-guthrie', 'frank-pallone'],
    ['Ethics', 'michael-guest', 'mark-desaulnier'],
    ['Financial Services', 'j-french-hill', 'maxine-waters'],
    ['Foreign Affairs', 'mast', 'meeks'],
    ['Homeland Security', 'andrew-r-garbarino', 'bennie-g-thompson'],
    ['House Administration', 'bryan-steil', 'joseph-d-morelle'],
    ['Judiciary', 'jim-jordan', 'jamie-raskin'],
    ['Natural Resources', 'bruce-westerman', 'jared-huffman'],
    ['Oversight and Government Reform', 'james-comer', 'robert-garcia'],
    ['Rules', 'virginia-foxx', 'mcgovern'],
    ['Science, Space, and Technology', 'brian-babin', 'zoe-lofgren'],
    ['Small Business', 'roger-williams', 'nydia-m-velazquez'],
    ['Transportation and Infrastructure', 'sam-graves', 'rick-larsen'],
    ["Veterans' Affairs", 'mike-bost', 'mark-takano'],
    ['Ways and Means', 'jason-smith', 'richard-e-neal']
  ];
  function comitesHTML(kind, people, comMap, standing, esMap) {
    const byId = {}; people.forEach(p => { byId[p.key.replace(/^ex\|/, '')] = p; });
    const partyOf = p => { const m = /\(([RDI])-[A-Z]{2}\)/.exec(p.name); return m ? m[1] : 'I'; };
    const chip = (p, role) => p
      ? '<button type="button" class="com-chip" data-key="' + esc(p.key) + '">' +
        '<span class="senh-dot senh-dot-' + partyOf(p).toLowerCase() + '"></span>' +
        esc(p.name) + (role ? ' <b>' + esc(role) + '</b>' : '') + '</button>'
      : '';
    let h = '<div class="com-panel" id="' + kind + 'ComPanel" hidden>';
    if (senMode === 'ene') h += '<p class="com-note">' + esc(tx(
      'Las asignaciones de comités del 120.º Congreso (desde el 3 de enero de 2027) aún no están publicadas; se muestra la composición vigente del 119.º Congreso.',
      'Committee assignments for the 120th Congress (from January 3, 2027) are not yet published; showing the current 119th Congress composition.')) + '</p>';
    standing.forEach(([name, chairId, rankId]) => {
      const members = Object.keys(comMap)
        .filter(id => (comMap[id] || []).some(c => c.replace(' — Chair', '') === name))
        .map(id => byId[id]).filter(Boolean)
        .sort((a, b) => a.name.localeCompare(b.name));
      const label = uiLang === 'es' && esMap[name] ? esMap[name] + ' (' + name + ')' : name;
      h += '<details class="com-item"><summary><span class="com-name">' + esc(label) + '</span>' +
        '<span class="com-count">' + members.length + ' ' + esc(tx('miembros', 'members')) + '</span></summary>' +
        '<div class="com-lead">' +
        '<div><span class="com-role">' + esc(tx('Presidente', 'Chair')) + '</span>' + chip(byId[chairId]) + '</div>' +
        '<div><span class="com-role">' + esc(tx('Miembro de mayor rango', 'Ranking Member')) + '</span>' + chip(byId[rankId]) + '</div>' +
        '</div><div class="com-members">' +
        members.map(p => chip(p, p.key.replace(/^ex\|/, '') === chairId ? tx('Presidente', 'Chair')
          : p.key.replace(/^ex\|/, '') === rankId ? tx('Mayor rango', 'Ranking') : '')).join('') +
        '</div>' + comStaffersHTML(name) + '</details>';
    });
    return h + '</div>';
  }
  function wireComites(wrap, kind) {
    const btn = wrap.querySelector('#' + kind + 'ComBtn');
    const panel = wrap.querySelector('#' + kind + 'ComPanel');
    if (!btn || !panel) return;
    btn.addEventListener('click', e => {
      e.stopPropagation();
      panel.hidden = !panel.hidden;
      btn.classList.toggle('on', !panel.hidden);
      if (!panel.hidden) panel.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    });
    panel.addEventListener('click', e => e.stopPropagation());
    panel.querySelectorAll('.com-chip').forEach(c =>
      c.addEventListener('click', () => openProfile(c.dataset.key)));
  }
  function comitesBtn(kind) {
    return '<div class="com-btnrow"><button type="button" class="sen-subtab com-btn" id="' + kind + 'ComBtn">' +
      esc(tx('Comités', 'Committees')) + '</button>' +
      '<button type="button" class="sen-subtab com-btn" id="' + kind + 'StfBtn">' +
      esc(tx('Staffers', 'Staffers')) + '</button></div>';
  }

  // Staffers del Congreso (15 dic 2026, orden de Juan Pablo): botón
  // «Staffers» al lado de «Comités» en Senado y Cámara, con la lista
  // completa de la unificación (100) de forma sencilla y pedagógica:
  // qué es un staffer, los dos tipos (oficina personal y comité),
  // buscador y filtros. En la nube de cada senador/representante van
  // sus staffers conocidos y en cada comité, los que dependen de él.
  // Solo datos que tenemos: sin correos ni fotos inventados.
  const staffState = {
    sen: { open: false, q: '', f: 'chamber' },
    hou: { open: false, q: '', f: 'chamber' }
  };
  const stfNorm = t => (t || '').toLowerCase().normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9 ]/g, ' ').replace(/\s+/g, ' ').trim();
  const stfAll = () => (typeof STAFFERS !== 'undefined' ? STAFFERS : []);
  function stfTipo(s) {
    if (/comité \+ oficina/i.test(s.t)) return tx('Comité + oficina', 'Committee + office');
    if (/staff de comité/i.test(s.t)) return tx('Staff de comité', 'Committee staff');
    if (/oficina personal/i.test(s.t)) return tx('Oficina personal', 'Personal office');
    if (/CHSA|CHCI/i.test(s.t)) return 'CHSA/CHCI';
    return tx('Sin identificar', 'Not identified yet');
  }
  function stfCargo(s) {
    return (uiLang === 'es' ? (s.cs || s.c) : (s.c || s.cs)) ||
      tx('Cargo aún no registrado', 'Position not recorded yet');
  }
  function stfChip(s) {
    const inner = '<span class="stf-ava">' + esc(initials(s.n)) + '</span>' +
      '<span><b>' + esc(s.n) + '</b>' +
      (s.c || s.cs ? ' <span class="stf-chip-c">' + esc(stfCargo(s)) + '</span>' : '') + '</span>';
    return s.key
      ? '<button type="button" class="stf-chip" data-stfkey="' + esc(s.key) + '">' + inner + '</button>'
      : '<span class="stf-chip stf-chip-np">' + inner + '</span>';
  }
  function wireStfChips(root) {
    root.querySelectorAll('[data-stfkey]').forEach(c =>
      c.addEventListener('click', e => { e.stopPropagation(); openProfile(c.dataset.stfkey); }));
  }
  // Staffers que dependen de un comité (vigentes; los «former/ex» no).
  function staffersForCommittee(name) {
    return stfAll().filter(s => s.com && !/former|ex-fellow/i.test(s.com) &&
      stfNorm(s.com).indexOf(stfNorm(name)) !== -1);
  }
  function comStaffersHTML(name) {
    const list = staffersForCommittee(name);
    if (!list.length) return '';
    return '<div class="stf-com"><span class="com-role">' +
      esc(tx('Staffers del comité', 'Committee staffers')) + ' (' + list.length + ')</span>' +
      '<div class="com-members">' + list.map(stfChip).join('') + '</div></div>';
  }
  // Staffers conocidos de un senador/representante (por su oficina).
  function staffersForMember(p) {
    const toks = stfNorm(p.name.replace(/\s*\([RDI]-[A-Z]{2}\)/, ''))
      .split(' ').filter(w => w.length > 1 && ['jr', 'sr', 'ii', 'iii', 'iv'].indexOf(w) === -1);
    if (toks.length < 2) return [];
    const last = toks[toks.length - 1], given = toks.slice(0, -1);
    // Apodos/nombres completos tal como constan en la unificación.
    const alias = { 'dan goldman': 'daniel goldman', 'rob wittman': 'robert wittman',
      'jim clyburn': 'james clyburn', 'james risch': 'jim risch', 'hal rogers': 'harold rogers', 'lou correa': 'luis correa' };
    return stfAll().filter(s => {
      if (!s.of) return false;
      let ofn = stfNorm(s.of);
      Object.keys(alias).forEach(a => { ofn = ofn.replace(a, alias[a]); });
      const ot = ofn.split(' ');
      return ot.indexOf(last) !== -1 && given.some(g => ot.indexOf(g) !== -1);
    });
  }
  function memberStaffersHTML(p) {
    const list = staffersForMember(p);
    if (!list.length) return '';
    return '<b>' + esc(tx('Staffers conocidos', 'Known staffers')) + ' (' + list.length + ')</b>' +
      '<div class="stf-cloud-list">' + list.map(stfChip).join('') + '</div>';
  }
  function stfCard(s) {
    const line = (icon, label, val) => val
      ? '<div class="stf-line"><span>' + icon + ' ' + esc(label) + '</span>' + esc(val) + '</div>' : '';
    const name = s.key
      ? '<button type="button" class="stf-name" data-stfkey="' + esc(s.key) + '">' + esc(s.n) + '</button>'
      : '<span class="stf-name">' + esc(s.n) + '</span>';
    return '<article class="stf-card"><div class="stf-head">' +
      '<span class="stf-ava stf-ava-lg">' + esc(initials(s.n)) + '</span>' +
      '<div>' + name + '<div class="stf-cargo">' + esc(stfCargo(s)) + '</div></div>' +
      '<span class="stf-badge">' + esc(stfTipo(s)) + '</span></div>' +
      line('🏛️', tx('Oficina', 'Office'), s.of) +
      line('👥', tx('Comité', 'Committee'), s.com) +
      line('📌', tx('Tema', 'Topic'), s.tema) +
      line('🏢', tx('Organización', 'Organization'),
        s.org && stfNorm(s.org) !== stfNorm(s.of || '') ? s.org : '') +
      line('🗳️', tx('Partido', 'Party'), s.par) +
      line('🎟️', tx('Eventos', 'Events'), s.ev) +
      (s.nota ? '<div class="stf-nota">⚠️ ' + esc(s.nota) + '</div>' : '') +
      (s.key ? '<button type="button" class="stf-perfil" data-stfkey="' + esc(s.key) + '">' +
        esc(tx('Ver o descargar perfil', 'View or download profile')) + '</button>'
        : '<div class="stf-sinperfil">' + esc(tx('Sin perfil todavía en el Repositorio.',
            'No profile in the Repository yet.')) + '</div>') +
      '</article>';
  }
  function stfFiltered(kind) {
    const st = staffState[kind], q = stfNorm(st.q);
    return stfAll().filter(s => {
      if (st.f === 'chamber' && s.ch !== kind && s.ch !== 'both') return false;
      if (st.f === 'oficina' && !/oficina/i.test(s.t)) return false;
      if (st.f === 'comite' && !/comité/i.test(s.t)) return false;
      if (st.f === 'sin' && !/sin identificar|CHSA|CHCI/i.test(s.t)) return false;
      if (!q) return true;
      const hay = stfNorm([s.n, s.c, s.cs, s.com, s.tema, s.of, s.org, s.par].join(' '));
      return q.split(' ').every(w => hay.indexOf(w) !== -1);
    });
  }
  function stfListHTML(kind) {
    const list = stfFiltered(kind);
    if (!list.length) return '<p class="stf-none">' +
      esc(tx('Sin resultados con ese filtro.', 'No results with that filter.')) + '</p>';
    const groups = [
      [tx('👥 Staff de comité: trabaja para todo el comité', '👥 Committee staff: works for the whole committee'),
        list.filter(s => /comité/i.test(s.t))],
      [tx('🏛️ Oficinas personales: trabaja para un senador o representante',
          '🏛️ Personal offices: works for one senator or representative'),
        list.filter(s => /oficina personal/i.test(s.t))
          .sort((a, b) => (a.of || '').localeCompare(b.of || '') || a.n.localeCompare(b.n))],
      [tx('❓ Sin identificar todavía / CHSA-CHCI', '❓ Not identified yet / CHSA-CHCI'),
        list.filter(s => /sin identificar|CHSA|CHCI/i.test(s.t))]
    ];
    return '<p class="stf-count">' + list.length + ' ' +
      esc(tx('staffers', 'staffers')) + '</p>' + groups.filter(g => g[1].length)
      .map(g => '<h4 class="stf-group">' + esc(g[0]) + ' (' + g[1].length + ')</h4>' +
        '<div class="stf-grid">' + g[1].map(stfCard).join('') + '</div>').join('');
  }
  function staffersHTML(kind) {
    const all = stfAll(), st = staffState[kind];
    const nCh = all.filter(s => s.ch === kind || s.ch === 'both').length;
    const chipF = (f, label) => '<button type="button" class="stf-fchip' +
      (st.f === f ? ' on' : '') + '" data-stff="' + f + '">' + esc(label) + '</button>';
    return '<div class="com-panel stf-panel" id="' + kind + 'StfPanel"' + (st.open ? '' : ' hidden') + '>' +
      '<div class="stf-intro"><h3>' + esc(tx('¿Qué es un staffer?', 'What is a staffer?')) + '</h3>' +
      '<p>' + esc(tx('Es la persona del equipo que asesora y apoya el trabajo legislativo. Hay dos tipos: el de oficina personal trabaja para un senador o representante, y el de comité trabaja para todo el comité. Aquí están los ' +
        all.length + ' que conocemos, con los datos que tenemos de cada uno.',
        'A staffer is a team member who advises and supports legislative work. There are two kinds: personal-office staff work for one senator or representative, and committee staff work for the whole committee. Here are the ' +
        all.length + ' we know, with the information we have on each.')) + '</p></div>' +
      '<div class="stf-tools"><input type="search" class="stf-search" id="' + kind + 'StfQ" ' +
      'autocomplete="off" value="' + esc(st.q) + '" placeholder="' +
      esc(tx('Buscar staffer, oficina o comité…', 'Search staffer, office or committee…')) + '">' +
      '<div class="stf-fchips">' +
      chipF('chamber', tx(kind === 'sen' ? 'Senado' : 'Cámara', kind === 'sen' ? 'Senate' : 'House') + ' (' + nCh + ')') +
      chipF('todos', tx('Todos', 'All') + ' (' + all.length + ')') +
      chipF('oficina', tx('Oficina personal', 'Personal office')) +
      chipF('comite', tx('Staff de comité', 'Committee staff')) +
      chipF('sin', tx('Sin identificar', 'Not identified')) +
      '</div></div><div id="' + kind + 'StfList">' + stfListHTML(kind) + '</div></div>';
  }
  function wireStaffers(wrap, kind) {
    const btn = wrap.querySelector('#' + kind + 'StfBtn');
    const panel = wrap.querySelector('#' + kind + 'StfPanel');
    const comPanel = wrap.querySelector('#' + kind + 'ComPanel');
    const comBtn = wrap.querySelector('#' + kind + 'ComBtn');
    if (!btn || !panel) return;
    btn.classList.toggle('on', staffState[kind].open);
    wireStfChips(panel);
    if (comPanel) wireStfChips(comPanel);
    btn.addEventListener('click', e => {
      e.stopPropagation();
      staffState[kind].open = !staffState[kind].open;
      panel.hidden = !staffState[kind].open;
      btn.classList.toggle('on', staffState[kind].open);
      if (staffState[kind].open) {
        if (comPanel) comPanel.hidden = true;
        if (comBtn) comBtn.classList.remove('on');
        panel.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
      }
    });
    panel.addEventListener('click', e => e.stopPropagation());
    const q = panel.querySelector('#' + kind + 'StfQ');
    const list = panel.querySelector('#' + kind + 'StfList');
    q.addEventListener('input', () => {
      staffState[kind].q = q.value;
      list.innerHTML = stfListHTML(kind);
      wireStfChips(list);
    });
    panel.querySelectorAll('[data-stff]').forEach(b => b.addEventListener('click', () => {
      staffState[kind].f = b.dataset.stff;
      panel.querySelectorAll('[data-stff]').forEach(x =>
        x.classList.toggle('on', x.dataset.stff === staffState[kind].f));
      list.innerHTML = stfListHTML(kind);
      wireStfChips(list);
    }));
  }

  function paintSenate() {
    const wrap = $('#senateHemi');
    if (!wrap) return;
    const sensHoy = PEOPLE.filter(p => p.title === 'U.S. Senator');
    const sens = senMode === 'ene'
      ? sensHoy.filter(p => SEN_OUT_2027.indexOf(p.key.replace(/^ex\|/, '')) === -1)
          .concat(PEOPLE.filter(p => p.title === 'U.S. Senator-elect'))
      : sensHoy;
    const partyOf = p => { const m = /\(([RDI])-[A-Z]{2}\)/.exec(p.name); return m ? m[1] : 'I'; };
    const stOf = p => { const m = /\([RDI]-([A-Z]{2})\)/.exec(p.name); return m ? m[1] : ''; };
    // Liderazgo especial (15 dic 2026, orden de Juan): no van como
    // puestos ordinarios del hemiciclo; van destacados en el estrado
    // (mesa directiva) con su cargo. Conteo total sigue siendo 100.
    // Liderazgo enero 2027 (120.º Congreso): Schumer líder de mayoría,
    // Schatz whip de mayoría, Thune/Barrasso minoría; presidente pro
    // tempore aún por definir, por eso el estrado lleva 4.
    const SEN_LEADERS = senMode === 'ene' ? [
      { id: 'schumer', es: 'Líder mayoría', en: 'Majority Leader' },
      { id: 'schatz', es: 'Whip mayoría', en: 'Majority Whip' },
      { id: 'thune', es: 'Líder minoría', en: 'Minority Leader' },
      { id: 'john-barrasso', es: 'Whip minoría', en: 'Minority Whip' }
    ] : [
      { id: 'schumer', es: 'Líder minoría', en: 'Minority Leader' },
      { id: 'durbin', es: 'Whip minoría', en: 'Minority Whip' },
      { id: 'grassley', es: 'Pte. pro tempore', en: 'President pro tempore' },
      { id: 'thune', es: 'Líder mayoría', en: 'Majority Leader' },
      { id: 'john-barrasso', es: 'Whip mayoría', en: 'Majority Whip' }
    ];
    const leaderIds = {}; SEN_LEADERS.forEach(l => { leaderIds[l.id] = l; });
    const idOf = p => p.key.replace(/^ex\|/, '');
    const leaders = SEN_LEADERS.map(l => sens.find(p => idOf(p) === l.id)).filter(Boolean);
    const ordinary = sens.filter(p => !leaderIds[idOf(p)]);
    const dem = ordinary.filter(p => partyOf(p) !== 'R'); // demócratas + independientes
    const rep = ordinary.filter(p => partyOf(p) === 'R');
    // Puestos: arcos concéntricos tipo hemiciclo clásico (punticos).
    const rows = ordinary.length === 96 ? [12, 15, 19, 23, 27] : [11, 15, 19, 23, 27]; // ordinarios + estrado = 100
    const cx = 500, cy = 470;
    const seats = [];
    rows.forEach((n, ri) => {
      const r = 150 + ri * 62;
      for (let i = 0; i < n; i++) {
        const ang = Math.PI - (i + 0.5) * Math.PI / n; // izquierda → derecha
        seats.push({ x: cx + r * Math.cos(ang), y: cy - r * Math.sin(ang), ang, row: ri });
      }
    });
    // Izquierda demócrata/independiente, derecha republicana.
    const byAngle = seats.slice().sort((a, b) => b.ang - a.ang);
    const left = byAngle.slice(0, dem.length), right = byAngle.slice(dem.length);
    // Dentro de cada bloque: filas internas y cercanía al pasillo
    // central primero (liderazgo al frente, como en la cámara).
    const orderBlock = arr => arr.slice().sort((a, b) =>
      a.row - b.row || Math.abs(a.ang - Math.PI / 2) - Math.abs(b.ang - Math.PI / 2));
    const assign = [];
    orderBlock(left).forEach((s, i) => assign.push({ s, p: dem[i] }));
    orderBlock(right).forEach((s, i) => assign.push({ s, p: rep[i] }));
    const color = { R: '#d93a3a', D: '#14607c', I: '#8a8f98' };
    let svg = '<svg class="senh-svg" viewBox="0 0 1000 640" role="group" aria-label="' +
      esc(tx('Hemiciclo del Senado de Estados Unidos', 'United States Senate chamber')) + '">';
    // Estrado central
    svg += '<path class="senh-podium" d="M 415 470 A 85 85 0 0 1 585 470 Z"/>' +
      '<text class="senh-podium-t" x="500" y="452" text-anchor="middle">' +
      esc(tx('SENADO', 'SENATE')) + '</text>';
    assign.forEach(({ s, p }) => {
      if (!p) return;
      svg += '<circle class="senh-seat" tabindex="0" role="button" data-key="' + esc(p.key) +
        '" cx="' + s.x.toFixed(1) + '" cy="' + s.y.toFixed(1) + '" r="17" fill="' + color[partyOf(p)] +
        '" aria-label="' + esc(p.name) + '"><title>' + esc(p.name) + '</title></circle>';
    });
    // Estrado mucho más ancho, como el de la Cámara (15 dic 2026,
    // orden de Juan): usa todo el ancho para que los cargos no se
    // pisen; en móvil el SVG escala completo, sin solapes.
    svg += '<rect class="senh-desk" x="15" y="488" width="970" height="140" rx="18"/>' +
      '<text class="senh-desk-t" x="500" y="518" text-anchor="middle">' +
      esc(tx('ESTRADO · MESA DIRECTIVA', 'DAIS · SENATE LEADERSHIP')) + '</text>';
    leaders.forEach((p, i) => {
      const x = 500 + (i - (leaders.length - 1) / 2) * 192, y = 552;
      const l = leaderIds[idOf(p)];
      svg += '<circle class="senh-seat senh-leader" tabindex="0" role="button" data-key="' + esc(p.key) +
        '" cx="' + x + '" cy="' + y + '" r="25" fill="' + color[partyOf(p)] +
        '" aria-label="' + esc(p.name + ', ' + tx(l.es, l.en)) + '"><title>' + esc(p.name) + '</title></circle>' +
        '<text class="senh-leader-i" x="' + x + '" y="' + (y + 6) + '" text-anchor="middle">' + esc(initials(p.name)) + '</text>' +
        '<text class="senh-leader-n" x="' + x + '" y="' + (y + 42) + '" text-anchor="middle">' +
        esc(p.name.replace(/\s*\([RDI]-[A-Z]{2}\)/, '').split(' ').slice(-1)[0]) + '</text>' +
        '<text class="senh-leader-r" x="' + x + '" y="' + (y + 57) + '" text-anchor="middle">' +
        esc(tx(l.es, l.en)) + '</text>';
    });
    svg += '</svg>';
    const nR = sens.filter(p => partyOf(p) === 'R').length, nD = sens.filter(p => partyOf(p) === 'D').length,
      nI = sens.filter(p => partyOf(p) === 'I').length;
    wrap.innerHTML =
      // Un solo interruptor de periodo: el de Congreso (#orgCongModes).
      '<p class="senh-modenote">' + esc(senMode === 'ene'
        ? tx('Electos el 3 de noviembre de 2026 · bloque demócrata 56 (54 demócratas + 2 independientes) · 44 republicanos',
             'Elected November 3, 2026 · Democratic bloc 56 (54 Democrats + 2 independents) · 44 Republicans')
        : tx('Composición vigente al 15 de diciembre de 2026', 'Composition in office as of December 15, 2026')) + '</p>' +
      '<div class="senh-search"><label class="senh-search-l" for="senSearch">' +
      esc(tx('Buscar senador', 'Search senator')) + '</label>' +
      '<input type="search" id="senSearch" class="senh-search-i" autocomplete="off" placeholder="' +
      esc(tx('Nombre, estado o partido…', 'Name, state or party…')) + '">' +
      '<div class="senh-results" id="senResults" hidden></div></div>' +
      '<div class="senh-counts">' +
      '<div class="senh-count senh-count-d"><b>' + nD + '</b><span>' + esc(tx('DEMÓCRATAS', 'DEMOCRATS')) + '</span></div>' +
      '<div class="senh-count senh-count-i"><b>' + nI + '</b><span>' + esc(tx('INDEPENDIENTES', 'INDEPENDENTS')) + '</span></div>' +
      '<div class="senh-count senh-count-r"><b>' + nR + '</b><span>' + esc(tx('REPUBLICANOS', 'REPUBLICANS')) + '</span></div>' +
      '</div>' + svg + comitesBtn('sen') +
      comitesHTML('sen', sensHoy, SEN_COMITES, SEN_STANDING, SEN_COM_ES) +
      staffersHTML('sen') +
      '<div class="senh-cloud" id="senCloud" hidden></div>';
    wireComites(wrap, 'sen');
    wireStaffers(wrap, 'sen');
    const cloud = $('#senCloud');
    const byKey = {}; sens.forEach(p => { byKey[p.key] = p; });
    function showCloud(p, seatEl) {
      senCloudKey = p.key;
      const st = SEN_STATES[stOf(p)] || stOf(p);
      const role = p.dep || tx('Senador por ', 'Senator for ') + st;
      const id = p.key.replace(/^ex\|/, '');
      const coms = SEN_COMITES[id] || [];
      cloud.innerHTML =
        '<button type="button" class="senh-x" aria-label="' + esc(tx('Cerrar', 'Close')) + '">✕</button>' +
        (p.photo ? '<img class="senh-ph" src="' + p.photo + '" alt="">'
                 : '<div class="senh-phx">' + esc(initials(p.name)) + '</div>') +
        '<div class="senh-nm">' + esc(p.name) + '</div>' +
        '<div class="senh-st">' + esc(tx('Representa a ', 'Represents ') + st) + '</div>' +
        '<div class="senh-role">' + esc(role) + '</div>' +
        '<div class="senh-btns">' +
        '<button type="button" class="senh-btn senh-btn-p" id="senBtnPerfil">' +
          esc(tx('Ver o descargar perfil', 'View or download profile')) + '</button>' +
        '<button type="button" class="senh-btn" id="senBtnComite">' +
          esc(tx('Ver comité', 'View committee')) + '</button>' +
        (staffersForMember(p).length
          ? '<button type="button" class="senh-btn" id="senBtnStaff">' +
            esc(tx('Ver staffers', 'View staffers')) + ' (' + staffersForMember(p).length + ')</button>' : '') +
        '</div>' +
        '<div class="senh-coms" id="senComs" hidden>' +
        (senMode === 'ene' && p.title === 'U.S. Senator-elect'
          ? esc(tx('Asignación de comités del 120.º Congreso aún no publicada.',
                   'Committee assignment for the 120th Congress not yet published.'))
          : coms.length
          ? '<b>' + esc(tx('Comités (Committee)', 'Committees')) + '</b><ul>' +
            coms.map(c => '<li>' + esc(uiLang === 'es' && SEN_COM_ES[c] ? SEN_COM_ES[c] + ' (' + c + ')' : c) + '</li>').join('') + '</ul>' +
            (senMode === 'ene' ? '<div>' + esc(tx('Asignaciones del Congreso actual; las del 120.º aún no se publican.',
              'Current Congress assignments; 120th Congress assignments not yet published.')) + '</div>' : '')
          : esc(tx('Asignación de comités aún no publicada en el calendario oficial del Senado.',
                   'Committee assignment not yet published in the official Senate calendar.'))) +
        '</div><div class="senh-coms" id="senStaff" hidden>' + memberStaffersHTML(p) + '</div>';
      clearTimeout(senFadeTimer); cloud.classList.remove('senh-fade');
      cloud.hidden = false;
      // Posición junto al puesto, sin salirse del contenedor.
      const wr = wrap.getBoundingClientRect(), sr = seatEl.getBoundingClientRect();
      const cw = cloud.offsetWidth, ch = cloud.offsetHeight;
      let x = sr.left - wr.left + sr.width / 2 - cw / 2;
      let y = sr.top - wr.top - ch - 12;
      if (y < 0) y = sr.top - wr.top + sr.height + 12;
      x = Math.max(4, Math.min(x, wr.width - cw - 4));
      cloud.style.left = x + 'px'; cloud.style.top = y + 'px';
      cloud.querySelector('.senh-x').addEventListener('click', hideCloud);
      $('#senBtnPerfil').addEventListener('click', () => openProfile(p.key));
      $('#senBtnComite').addEventListener('click', () => { $('#senComs').hidden = !$('#senComs').hidden; });
      const senBtnStaff = $('#senBtnStaff');
      if (senBtnStaff) senBtnStaff.addEventListener('click', () => {
        const el = $('#senStaff'); el.hidden = !el.hidden; wireStfChips(el);
      });
      wrap.querySelectorAll('.senh-seat').forEach(el =>
        el.classList.toggle('senh-on', el.dataset.key === p.key));
    }
    function hideCloud() {
      clearTimeout(senFadeTimer); senPinned = false;
      senCloudKey = null; cloud.hidden = true; cloud.classList.remove('senh-fade');
      wrap.querySelectorAll('.senh-seat.senh-on').forEach(el => el.classList.remove('senh-on'));
    }
    wrap.querySelectorAll('.senh-seat').forEach(el => {
      const p = byKey[el.dataset.key];
      el.addEventListener('mouseenter', () => { senPinned = false; showCloud(p, el); });
      el.addEventListener('mouseleave', () => {
        if (senPinned) return;
        clearTimeout(senFadeTimer);
        senFadeTimer = setTimeout(() => {
          if (cloud.matches(':hover')) return;
          cloud.classList.add('senh-fade');
          senFadeTimer = setTimeout(hideCloud, 280);
        }, 120);
      });
      el.addEventListener('focus', () => showCloud(p, el));
      el.addEventListener('click', e => {
        e.stopPropagation();
        if (senCloudKey === p.key && !cloud.hidden && senPinned) hideCloud();
        else { senPinned = true; showCloud(p, el); }
      });
    });
    cloud.addEventListener('click', e => e.stopPropagation());
    cloud.addEventListener('mouseenter', () => { clearTimeout(senFadeTimer); cloud.classList.remove('senh-fade'); });
    cloud.addEventListener('mouseleave', () => {
      if (senPinned) return;
      cloud.classList.add('senh-fade');
      senFadeTimer = setTimeout(hideCloud, 280);
    });
    wrap.addEventListener('click', hideCloud);
    // Buscador de senador (15 dic 2026, orden de Juan): por nombre,
    // estado (nombre o sigla) o partido; resalta el puesto en el
    // hemiciclo y abre su nube.
    const senInput = $('#senSearch'), senRes = $('#senResults');
    const norm = t => (t || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
    const partyTerms = { R: 'r republicano republicanos republican republicans gop',
      D: 'd democrata democratas democrat democrats',
      I: 'i independiente independientes independent independents' };
    function senMatches(q) {
      q = norm(q).trim(); if (!q) return [];
      return sens.filter(p => {
        const hay = norm(p.name + ' ' + (SEN_STATES[stOf(p)] || '') + ' ' + stOf(p) +
          ' ' + partyTerms[partyOf(p)]);
        return q.split(/\s+/).every(w => hay.indexOf(w) !== -1);
      });
    }
    function senPick(p) {
      const el = wrap.querySelector('.senh-seat[data-key="' + p.key + '"]');
      if (!el) return;
      senRes.hidden = true;
      wrap.querySelectorAll('.senh-seat').forEach(x => x.classList.remove('senh-dim', 'senh-found'));
      el.classList.add('senh-found');
      el.scrollIntoView({ block: 'center', behavior: 'smooth' });
      setTimeout(() => { senPinned = true; showCloud(p, el); }, 250);
    }
    senInput.addEventListener('click', e => e.stopPropagation());
    senInput.addEventListener('input', () => {
      const ms = senMatches(senInput.value);
      const keys = {}; ms.forEach(p => { keys[p.key] = 1; });
      wrap.querySelectorAll('.senh-seat').forEach(el => {
        el.classList.toggle('senh-dim', !!senInput.value.trim() && !keys[el.dataset.key]);
        el.classList.remove('senh-found');
      });
      if (!senInput.value.trim()) { senRes.hidden = true; senRes.innerHTML = ''; return; }
      senRes.innerHTML = ms.length
        ? ms.slice(0, 12).map(p => '<button type="button" class="senh-res" data-key="' + esc(p.key) + '">' +
            '<span class="senh-dot senh-dot-' + partyOf(p).toLowerCase() + '"></span>' +
            esc(p.name) + ' · ' + esc(SEN_STATES[stOf(p)] || stOf(p)) + '</button>').join('')
        : '<div class="senh-nores">' + esc(tx('Sin resultados', 'No results')) + '</div>';
      senRes.hidden = false;
      senRes.querySelectorAll('.senh-res').forEach(b =>
        b.addEventListener('click', e => { e.stopPropagation(); senPick(byKey[b.dataset.key]); }));
    });
    senInput.addEventListener('keydown', e => {
      if (e.key === 'Enter') { const ms = senMatches(senInput.value); if (ms.length) senPick(ms[0]); }
      if (e.key === 'Escape') { senInput.value = ''; senInput.dispatchEvent(new Event('input')); hideCloud(); }
    });
  }

  // Cámara de Representantes (15 dic 2026, orden de Juan): mismo
  // hemiciclo de punticos que el Senado, con los 432 representantes
  // vigentes (218R, 213D, 1I; 3 vacantes). Liderazgo en el estrado,
  // buscador, nube grande con fade, botones perfil y comité.
  // Comités por id (lista oficial del Clerk, 3 dic 2026).
  const HOU_COMITES = {"nicholas-j-begich": ["Natural Resources", "Transportation and Infrastructure", "Science, Space, and Technology"], "barry-moore": ["Agriculture", "Judiciary"], "figures": ["Agriculture", "Transportation and Infrastructure"], "rogers": ["Armed Services — Chair"], "robert-b-aderholt": ["Appropriations"], "dale-w-strong": ["Appropriations", "Homeland Security"], "gary-j-palmer": ["Oversight and Government Reform", "Energy and Commerce"], "terri-a-sewell": ["House Administration", "Joint Committee on Printing", "Ways and Means"], "eric-a-rick-crawford": ["Agriculture", "Permanent Select Committee on Intelligence — Chair", "Transportation and Infrastructure — Chair"], "j-french-hill": ["Financial Services — Chair", "Permanent Select Committee on Intelligence"], "steve-womack": ["Appropriations"], "bruce-westerman": ["Natural Resources — Chair", "Transportation and Infrastructure"], "david-schweikert": ["Joint Economic Committee — Chair", "Ways and Means"], "elijah-crane": ["Oversight and Government Reform", "Homeland Security"], "yassamin-ansari": ["Oversight and Government Reform", "Natural Resources"], "greg-stanton": ["Foreign Affairs", "Transportation and Infrastructure", "Select Committee on the Strategic Competition Between the United States and the Chinese Communist Party"], "andy-biggs": ["Oversight and Government Reform", "Judiciary"], "juan-ciscomani": ["Appropriations", "Veterans' Affairs"], "adelita-s-grijalva": ["Education and Workforce", "Natural Resources"], "abraham-j-hamadeh": ["Armed Services", "Veterans' Affairs"], "paul-a-gosar": ["Oversight and Government Reform", "Natural Resources"], "james-gallagher": ["Foreign Affairs", "Transportation and Infrastructure", "Science, Space, and Technology"], "jared-huffman": ["Natural Resources", "Transportation and Infrastructure"], "kevin-kiley": ["Education and Workforce", "Judiciary", "Transportation and Infrastructure"], "mike-thompson": ["Ways and Means"], "tom-mcclintock": ["Budget", "Natural Resources", "Judiciary"], "bera": ["Foreign Affairs", "Permanent Select Committee on Intelligence"], "doris-o-matsui": ["Energy and Commerce"], "john-garamendi": ["Armed Services", "Transportation and Infrastructure"], "josh-harder": ["Appropriations"], "mark-desaulnier": ["Education and Workforce", "Transportation and Infrastructure", "Ethics"], "nancy-pelosi": [], "lateefah-simon": ["Oversight and Government Reform", "Small Business"], "adam-gray": ["Agriculture", "Natural Resources"], "aisha-wahab": [], "kevin-mullin": ["Energy and Commerce"], "sam-t-liccardo": ["Financial Services"], "ro-khanna": ["Armed Services", "Oversight and Government Reform", "Select Committee on the Strategic Competition Between the United States and the Chinese Communist Party"], "zoe-lofgren": ["Judiciary", "Science, Space, and Technology"], "jimmy-panetta": ["Budget", "Ways and Means"], "vince-fong": ["Homeland Security", "Transportation and Infrastructure", "Science, Space, and Technology"], "jim-costa": ["Agriculture", "Foreign Affairs"], "david-g-valadao": ["Agriculture", "Appropriations", "Joint Committee on the Library"], "jay-obernolte": ["Budget", "Energy and Commerce", "Science, Space, and Technology"], "salud-o-carbajal": ["Agriculture", "Armed Services", "Transportation and Infrastructure"], "raul-ruiz": ["Energy and Commerce"], "julia-brownley": ["Natural Resources", "Transportation and Infrastructure", "Veterans' Affairs"], "george-whitesides": ["Armed Services", "Science, Space, and Technology"], "judy-chu": ["Budget", "Ways and Means"], "luz-m-rivas": ["Natural Resources", "Science, Space, and Technology"], "laura-friedman": ["Transportation and Infrastructure", "Science, Space, and Technology"], "gilbert-ray-cisneros": ["Armed Services", "Small Business"], "brad-sherman": ["Financial Services", "Foreign Affairs"], "pete-aguilar": ["Appropriations"], "norma-j-torres": ["Appropriations", "House Administration"], "ted-lieu": ["Foreign Affairs", "Judiciary"], "sydney-kamlager-dove": ["Foreign Affairs", "Judiciary"], "linda-t-sanchez": ["Ways and Means"], "mark-takano": ["Education and Workforce", "Veterans' Affairs"], "young-kim": ["Financial Services", "Foreign Affairs", "Select Committee on the Strategic Competition Between the United States and the Chinese Communist Party"], "ken-calvert": ["Appropriations"], "robert-garcia": ["Oversight and Government Reform", "Transportation and Infrastructure"], "maxine-waters": ["Financial Services"], "nanette-diaz-barragan": ["Energy and Commerce"], "derek-tran": ["Armed Services", "Small Business"], "j-luis-correa": ["Homeland Security", "Judiciary"], "dave-min": ["Joint Economic Committee", "Oversight and Government Reform", "Natural Resources"], "darrell-issa": ["Foreign Affairs", "Judiciary", "Science, Space, and Technology"], "mike-levin": ["Appropriations"], "scott-h-peters": ["Budget", "Energy and Commerce"], "jacobs": ["Armed Services", "Foreign Affairs"], "juan-vargas": ["Financial Services"], "diana-degette": ["Energy and Commerce"], "joe-neguse": ["Natural Resources", "Judiciary", "Rules"], "jeff-hurd": ["Natural Resources", "Transportation and Infrastructure", "Science, Space, and Technology"], "lauren-boebert": ["Oversight and Government Reform", "Natural Resources"], "jeff-crank": ["Armed Services", "Natural Resources"], "jason-crow": ["Armed Services", "Permanent Select Committee on Intelligence"], "brittany-pettersen": ["Financial Services"], "gabe-evans": ["Homeland Security", "Energy and Commerce"], "john-b-larson": ["Ways and Means"], "joe-courtney": ["Armed Services", "Education and Workforce"], "rosa-l-delauro": ["Appropriations"], "james-a-himes": ["Financial Services", "Permanent Select Committee on Intelligence"], "jahana-hayes": ["Agriculture", "Education and Workforce"], "sarah-mcbride": ["Foreign Affairs", "Science, Space, and Technology"], "jimmy-patronis": ["Transportation and Infrastructure", "Small Business"], "neal-p-dunn": ["Energy and Commerce — Chair", "Select Committee on the Strategic Competition Between the United States and the Chinese Communist Party"], "kat-cammack": ["Agriculture", "Energy and Commerce"], "aaron-bean": ["Ways and Means"], "john-h-rutherford": ["Appropriations"], "randy-fine": ["Education and Workforce", "Foreign Affairs"], "cory-mills": ["Armed Services", "Foreign Affairs"], "mike-haridopolos": ["Financial Services", "Science, Space, and Technology"], "darren-soto": ["Energy and Commerce", "Natural Resources"], "maxwell-frost": ["Oversight and Government Reform", "Transportation and Infrastructure"], "daniel-webster": ["Natural Resources", "Transportation and Infrastructure", "Science, Space, and Technology"], "gus-m-bilirakis": ["Energy and Commerce", "Select Committee on the Strategic Competition Between the United States and the Chinese Communist Party"], "anna-paulina-luna": ["Foreign Affairs", "Oversight and Government Reform"], "kathy-castor": ["Energy and Commerce", "Select Committee on the Strategic Competition Between the United States and the Chinese Communist Party"], "laurel-m-lee": ["House Administration — Chair", "Energy and Commerce", "Judiciary"], "vern-buchanan": ["Joint Committee on Taxation", "Ways and Means"], "w-gregory-steube": ["Permanent Select Committee on Intelligence", "Ways and Means"], "scott-franklin": ["Appropriations", "Science, Space, and Technology"], "byron-donalds": ["Financial Services", "Oversight and Government Reform"], "mast": ["Foreign Affairs — Chair", "Transportation and Infrastructure"], "frankel": ["Appropriations"], "jared-moskowitz": ["Foreign Affairs", "Judiciary", "Select Subcommittee to Investigate the Remaining Questions Surrounding January 6, 2021"], "frederica-s-wilson": ["Education and Workforce", "Transportation and Infrastructure"], "debbie-wasserman-schultz": ["Appropriations", "Foreign Affairs"], "diaz-balart": ["Appropriations — Chair"], "maria-elvira-salazar": ["Financial Services", "Foreign Affairs"], "carlos-a-gimenez": ["Armed Services", "Homeland Security", "Select Committee on the Strategic Competition Between the United States and the Chinese Communist Party"], "earl-l-buddy-carter": ["Budget", "Energy and Commerce"], "sanford-d-bishop": ["Appropriations"], "brian-jack": ["Oversight and Government Reform", "Rules", "Small Business"], "henry-c-hank-johnson": ["Judiciary", "Transportation and Infrastructure"], "nikema-williams": ["Financial Services"], "lucy-mcbath": ["Education and Workforce", "Judiciary"], "richard-mccormick": ["Armed Services", "Oversight and Government Reform", "Science, Space, and Technology"], "austin-scott": ["Agriculture — Chair", "Armed Services", "Permanent Select Committee on Intelligence", "Rules"], "andrew-s-clyde": ["Appropriations", "Budget"], "mike-collins": ["Natural Resources", "Transportation and Infrastructure", "Science, Space, and Technology"], "barry-loudermilk": ["Financial Services", "House Administration", "Select Subcommittee to Investigate the Remaining Questions Surrounding January 6, 2021 — Chair"], "rick-w-allen": ["Education and Workforce", "Energy and Commerce"], "everton-blair": ["Financial Services"], "clay-fuller": ["Transportation and Infrastructure", "Small Business"], "ed-case": ["Appropriations"], "jill-n-tokuda": ["Agriculture", "Armed Services", "Select Committee on the Strategic Competition Between the United States and the Chinese Communist Party"], "mariannette-miller-meeks": ["Energy and Commerce", "Veterans' Affairs"], "ashley-hinson": ["Appropriations", "Ethics", "Select Committee on the Strategic Competition Between the United States and the Chinese Communist Party"], "zachary-nunn": ["Agriculture", "Financial Services", "Select Committee on the Strategic Competition Between the United States and the Chinese Communist Party"], "randy-feenstra": ["Agriculture", "Ways and Means"], "russ-fulcher": ["Energy and Commerce", "Natural Resources"], "michael-k-simpson": ["Appropriations"], "jonathan-l-jackson": ["Agriculture", "Foreign Affairs"], "robin-l-kelly": ["Energy and Commerce"], "delia-c-ramirez": ["Homeland Security", "Veterans' Affairs"], "jesus-g-chuy-garcia": ["Judiciary", "Transportation and Infrastructure"], "quigley": ["Appropriations", "Permanent Select Committee on Intelligence"], "sean-casten": ["Financial Services", "Joint Economic Committee"], "danny-k-davis": ["Ways and Means"], "raja-krishnamoorthi": ["Oversight and Government Reform", "Permanent Select Committee on Intelligence", "Select Committee on the Strategic Competition Between the United States and the Chinese Communist Party"], "janice-d-schakowsky": ["Energy and Commerce"], "bradley-scott-schneider": ["Foreign Affairs", "Ways and Means"], "bill-foster": ["Financial Services", "Science, Space, and Technology"], "mike-bost": ["Agriculture", "Transportation and Infrastructure", "Veterans' Affairs — Chair"], "nikki-budzinski": ["Agriculture", "Veterans' Affairs"], "lauren-underwood": ["Appropriations"], "mary-e-miller": ["Agriculture", "Education and Workforce", "House Administration", "Joint Committee on Printing"], "darin-lahood": ["Permanent Select Committee on Intelligence", "Ways and Means", "Select Committee on the Strategic Competition Between the United States and the Chinese Communist Party"], "eric-sorensen": ["Agriculture", "Armed Services"], "frank-j-mrvan": ["Appropriations"], "rudy-yakym": ["Ways and Means"], "marlin-a-stutzman": ["Financial Services", "Budget"], "james-r-baird": ["Agriculture", "Foreign Affairs", "Science, Space, and Technology"], "victoria-spartz": ["Joint Economic Committee"], "jefferson-shreve": ["Appropriations"], "andre-carson": ["Permanent Select Committee on Intelligence", "Transportation and Infrastructure", "Select Committee on the Strategic Competition Between the United States and the Chinese Communist Party"], "mark-b-messmer": ["Agriculture", "Armed Services", "Education and Workforce"], "erin-houchin": ["Budget", "Energy and Commerce", "Rules"], "tracey-mann": ["Agriculture", "Transportation and Infrastructure"], "derek-schmidt": ["Armed Services", "Judiciary", "Small Business"], "sharice-davids": ["Agriculture", "Transportation and Infrastructure"], "ron-estes": ["Budget", "Joint Economic Committee", "Ways and Means"], "james-comer": ["Education and Workforce", "Oversight and Government Reform — Chair"], "brett-guthrie": ["Energy and Commerce — Chair"], "morgan-mcgarvey": ["Budget", "Small Business", "Veterans' Affairs"], "thomas-massie": ["Judiciary", "Transportation and Infrastructure"], "harold-rogers": ["Appropriations"], "andy-barr": ["Financial Services", "Foreign Affairs", "Select Committee on the Strategic Competition Between the United States and the Chinese Communist Party"], "steve-scalise": [], "troy-a-carter": ["Homeland Security", "Energy and Commerce"], "clay-higgins": ["Armed Services", "Oversight and Government Reform", "Select Subcommittee to Investigate the Remaining Questions Surrounding January 6, 2021"], "mike-johnson": [], "julia-letlow": ["Appropriations", "Education and Workforce"], "cleo-fields": ["Financial Services"], "richard-e-neal": ["Joint Committee on Taxation", "Ways and Means"], "mcgovern": ["Agriculture", "Rules"], "lori-trahan": ["Energy and Commerce"], "jake-auchincloss": ["Energy and Commerce"], "katherine-m-clark": [], "seth-moulton": ["Armed Services", "Transportation and Infrastructure", "Select Committee on the Strategic Competition Between the United States and the Chinese Communist Party"], "ayanna-pressley": ["Financial Services", "Oversight and Government Reform"], "stephen-f-lynch": ["Financial Services", "Oversight and Government Reform"], "william-r-keating": ["Armed Services", "Foreign Affairs"], "andy-harris": ["Appropriations"], "johnny-olszewski": ["Foreign Affairs", "Small Business"], "sarah-elfreth": ["Armed Services", "Natural Resources"], "glenn-ivey": ["Appropriations", "Ethics"], "steny-h-hoyer": ["Appropriations"], "april-mcclain-delaney": ["Agriculture", "Science, Space, and Technology"], "kweisi-mfume": ["Foreign Affairs", "Oversight and Government Reform"], "jamie-raskin": ["Judiciary"], "chellie-pingree": ["Agriculture", "Appropriations"], "jared-f-golden": ["Armed Services", "Natural Resources"], "jack-bergman": ["Armed Services", "Budget", "Veterans' Affairs"], "john-r-moolenaar": ["Appropriations", "Select Committee on the Strategic Competition Between the United States and the Chinese Communist Party — Chair"], "hillary-j-scholten": ["Transportation and Infrastructure", "Small Business"], "bill-huizenga": ["Financial Services", "Foreign Affairs"], "tim-walberg": ["Education and Workforce — Chair", "Natural Resources"], "debbie-dingell": ["Energy and Commerce", "Natural Resources"], "tom-barrett": ["Transportation and Infrastructure", "Veterans' Affairs"], "kristen-mcdonald-rivet": ["Agriculture", "Transportation and Infrastructure"], "lisa-c-mcclain": ["Financial Services", "Education and Workforce"], "john-james": ["Energy and Commerce"], "haley-m-stevens": ["Education and Workforce", "Science, Space, and Technology", "Select Committee on the Strategic Competition Between the United States and the Chinese Communist Party"], "rashida-tlaib": ["Financial Services", "Oversight and Government Reform"], "shri-thanedar": ["Agriculture", "Homeland Security"], "brad-finstad": ["Agriculture", "Armed Services", "Small Business"], "angie-craig": ["Agriculture"], "kelly-morrison": ["Small Business", "Veterans' Affairs"], "betty-mccollum": ["Appropriations"], "ilhan-omar": ["Budget", "Education and Workforce"], "tom-emmer": ["Financial Services"], "michelle-fischbach": ["Rules", "Ways and Means"], "pete-stauber": ["Natural Resources", "Transportation and Infrastructure", "Small Business"], "wesley-bell": ["Armed Services", "Foreign Affairs", "Oversight and Government Reform"], "ann-wagner": ["Financial Services", "Permanent Select Committee on Intelligence"], "robert-f-onder": ["Education and Workforce", "Judiciary", "Transportation and Infrastructure"], "mark-alford": ["Appropriations", "Small Business"], "emanuel-cleaver": ["Financial Services"], "sam-graves": ["Armed Services", "Transportation and Infrastructure — Chair"], "eric-burlison": ["Oversight and Government Reform", "Transportation and Infrastructure"], "jason-smith": ["Joint Committee on Taxation — Chair", "Ways and Means — Chair"], "trent-kelly": ["Agriculture", "Armed Services", "Permanent Select Committee on Intelligence"], "bennie-g-thompson": ["Homeland Security"], "michael-guest": ["Appropriations", "Homeland Security", "Ethics — Chair"], "mike-ezell": ["Natural Resources", "Transportation and Infrastructure"], "ryan-k-zinke": ["Appropriations", "Foreign Affairs"], "troy-downing": ["Financial Services", "Natural Resources"], "donald-g-davis": ["Agriculture", "Armed Services"], "deborah-k-ross": ["Judiciary", "Ethics", "Science, Space, and Technology"], "gregory-f-murphy": ["House Administration", "Joint Committee on Printing", "Veterans' Affairs", "Ways and Means"], "valerie-p-foushee": ["Transportation and Infrastructure", "Science, Space, and Technology"], "virginia-foxx": ["Education and Workforce", "Oversight and Government Reform", "Rules — Chair"], "addison-p-mcdowell": ["Budget", "Natural Resources", "Transportation and Infrastructure"], "david-rouzer": ["Agriculture", "Transportation and Infrastructure", "Science, Space, and Technology"], "mark-harris": ["Agriculture", "Education and Workforce", "Judiciary"], "richard-hudson": ["Energy and Commerce"], "pat-harrigan": ["Armed Services", "Science, Space, and Technology"], "chuck-edwards": ["Appropriations", "Budget"], "alma-s-adams": ["Agriculture", "Education and Workforce"], "brad-knott": ["Homeland Security", "Judiciary", "Transportation and Infrastructure", "Ethics"], "tim-moore": ["Financial Services", "Budget"], "julie-fedorchak": ["Energy and Commerce"], "mike-flood": ["Financial Services"], "don-bacon": ["Agriculture", "Armed Services"], "adrian-smith": ["Joint Committee on Taxation", "Ways and Means"], "chris-pappas": ["Transportation and Infrastructure", "Veterans' Affairs"], "maggie-goodlander": ["Armed Services", "Small Business", "Veterans' Affairs"], "donald-norcross": ["Armed Services", "Education and Workforce"], "jefferson-van-drew": ["Judiciary", "Transportation and Infrastructure"], "herbert-c-conaway": ["Armed Services", "Veterans' Affairs"], "christopher-h-smith": ["Foreign Affairs"], "josh-gottheimer": ["Financial Services", "Permanent Select Committee on Intelligence"], "frank-pallone": ["Energy and Commerce"], "thomas-h-kean": ["Foreign Affairs", "Energy and Commerce"], "robert-menendez": ["Energy and Commerce"], "nellie-pou": ["Homeland Security", "Transportation and Infrastructure"], "lamonica-mciver": ["Homeland Security", "Small Business"], "analilia-mejia": ["Homeland Security", "Small Business"], "bonnie-watson-coleman": ["Appropriations", "Budget"], "melanie-a-stansbury": ["Oversight and Government Reform", "Natural Resources"], "gabe-vasquez": ["Agriculture", "Armed Services"], "teresa-leger-fernandez": ["Natural Resources", "Rules"], "dina-titus": ["Foreign Affairs", "Transportation and Infrastructure"], "mark-e-amodei": ["Appropriations", "Natural Resources"], "susie-lee": ["Appropriations", "Natural Resources"], "steven-horsford": ["Ways and Means"], "nick-lalota": ["Appropriations", "Homeland Security"], "andrew-r-garbarino": ["Financial Services", "Homeland Security — Chair", "Ethics"], "thomas-r-suozzi": ["Ways and Means", "Select Committee on the Strategic Competition Between the United States and the Chinese Communist Party"], "laura-gillen": ["Transportation and Infrastructure", "Science, Space, and Technology"], "meeks": ["Financial Services", "Foreign Affairs"], "grace-meng": ["Appropriations"], "nydia-m-velazquez": ["Financial Services", "Small Business"], "hakeem-s-jeffries": [], "yvette-d-clarke": ["Energy and Commerce"], "daniel-s-goldman": ["Homeland Security", "Judiciary"], "nicole-malliotakis": ["Joint Economic Committee", "Ways and Means"], "jerrold-nadler": ["Judiciary", "Transportation and Infrastructure"], "adriano-espaillat": ["Appropriations"], "alexandria-ocasio-cortez": ["Energy and Commerce"], "ritchie-torres": ["Financial Services", "Select Committee on the Strategic Competition Between the United States and the Chinese Communist Party"], "george-latimer": ["Foreign Affairs", "Small Business"], "michael-lawler": ["Financial Services", "Foreign Affairs"], "patrick-ryan": ["Armed Services", "Transportation and Infrastructure"], "josh-riley": ["Agriculture", "Science, Space, and Technology"], "paul-tonko": ["Budget", "Energy and Commerce"], "elise-m-stefanik": ["Armed Services", "Education and Workforce", "Permanent Select Committee on Intelligence"], "john-w-mannion": ["Agriculture", "Education and Workforce"], "nicholas-a-langworthy": ["Oversight and Government Reform", "Energy and Commerce", "Rules"], "claudia-tenney": ["Permanent Select Committee on Intelligence", "Science, Space, and Technology", "Ways and Means"], "joseph-d-morelle": ["Appropriations", "House Administration", "Joint Committee on the Library", "Joint Committee on Printing"], "timothy-m-kennedy": ["Homeland Security", "Veterans' Affairs"], "greg-landsman": ["Energy and Commerce"], "david-j-taylor": ["Agriculture", "Transportation and Infrastructure"], "joyce-beatty": ["Financial Services"], "jim-jordan": ["Oversight and Government Reform", "Judiciary — Chair"], "robert-e-latta": ["Energy and Commerce"], "michael-a-rulli": ["Education and Workforce", "Energy and Commerce"], "max-l-miller": ["Foreign Affairs", "Ways and Means"], "warren-davidson": ["Financial Services", "Foreign Affairs"], "marcy-kaptur": ["Appropriations", "Budget"], "michael-r-turner": ["Armed Services", "Oversight and Government Reform"], "shontel-m-brown": ["Agriculture", "Oversight and Government Reform", "Select Committee on the Strategic Competition Between the United States and the Chinese Communist Party"], "troy-balderson": ["Energy and Commerce"], "emilia-strong-sykes": ["Transportation and Infrastructure", "Science, Space, and Technology"], "david-p-joyce": ["Appropriations"], "mike-carey": ["Budget", "House Administration", "Joint Committee on the Library", "Ways and Means"], "mark-tedford": ["Homeland Security", "Small Business"], "josh-brecheen": ["Budget", "Homeland Security"], "frank-d-lucas": ["Agriculture", "Financial Services"], "tom-cole": ["Appropriations — Chair"], "stephanie-i-bice": ["Appropriations", "House Administration"], "suzanne-bonamici": ["Education and Workforce", "Science, Space, and Technology"], "cliff-bentz": ["Energy and Commerce", "Natural Resources"], "maxine-dexter": ["Natural Resources", "Veterans' Affairs"], "val-t-hoyle": ["Natural Resources", "Transportation and Infrastructure"], "janelle-s-bynum": ["Financial Services"], "andrea-salinas": ["Agriculture", "Science, Space, and Technology"], "brian-k-fitzpatrick": ["Permanent Select Committee on Intelligence", "Ways and Means"], "brendan-f-boyle": ["Budget", "Ways and Means"], "dwight-evans": ["Ways and Means"], "madeleine-dean": ["Appropriations", "Foreign Affairs"], "mary-gay-scanlon": ["Judiciary", "Rules"], "chrissy-houlahan": ["Armed Services", "Permanent Select Committee on Intelligence"], "ryan-mackenzie": ["Education and Workforce", "Foreign Affairs", "Homeland Security"], "robert-p-bresnahan": ["Agriculture", "Transportation and Infrastructure", "Small Business"], "daniel-meuser": ["Financial Services", "Small Business"], "scott-perry": ["Foreign Affairs", "Oversight and Government Reform", "Permanent Select Committee on Intelligence", "Transportation and Infrastructure"], "lloyd-smucker": ["Budget", "Joint Economic Committee", "Ways and Means"], "summer-l-lee": ["Education and Workforce", "Judiciary"], "john-joyce": ["Energy and Commerce"], "guy-reschenthaler": ["Appropriations"], "glenn-thompson": ["Agriculture — Chair", "Education and Workforce"], "mike-kelly": ["Ways and Means"], "christopher-r-deluzio": ["Armed Services", "Transportation and Infrastructure"], "gabe-amo": ["Budget", "Foreign Affairs", "Science, Space, and Technology"], "seth-magaziner": ["Homeland Security", "Natural Resources"], "nancy-mace": ["Armed Services", "Oversight and Government Reform", "Veterans' Affairs"], "joe-wilson": ["Armed Services", "Education and Workforce", "Foreign Affairs"], "sheri-biggs": ["Foreign Affairs", "Homeland Security", "Science, Space, and Technology"], "william-r-timmons": ["Financial Services", "Oversight and Government Reform"], "ralph-norman": ["Financial Services", "Budget", "Rules"], "james-e-clyburn": ["Appropriations"], "russell-fry": ["Energy and Commerce", "Judiciary"], "dusty-johnson": ["Agriculture", "Transportation and Infrastructure", "Select Committee on the Strategic Competition Between the United States and the Chinese Communist Party"], "diana-harshbarger": ["Energy and Commerce"], "tim-burchett": ["Foreign Affairs", "Oversight and Government Reform", "Transportation and Infrastructure"], "charles-j-chuck-fleischmann": ["Appropriations", "Science, Space, and Technology"], "scott-desjarlais": ["Agriculture", "Armed Services"], "andrew-ogles": ["Financial Services", "Homeland Security"], "john-w-rose": ["Agriculture", "Financial Services"], "matt-van-epps": ["Homeland Security", "Science, Space, and Technology"], "david-kustoff": ["Ways and Means"], "steve-cohen": ["Permanent Select Committee on Intelligence", "Judiciary"], "nathaniel-moran": ["Ethics", "Ways and Means", "Select Committee on the Strategic Competition Between the United States and the Chinese Communist Party"], "crenshaw": ["Energy and Commerce", "Permanent Select Committee on Intelligence"], "keith-self": ["Foreign Affairs", "Science, Space, and Technology", "Veterans' Affairs"], "pat-fallon": ["Armed Services", "Oversight and Government Reform", "Permanent Select Committee on Intelligence"], "lance-gooden": ["Armed Services", "Judiciary"], "jake-ellzey": ["Appropriations", "Small Business"], "lizzie-fletcher": ["Energy and Commerce"], "morgan-luttrell": ["Armed Services", "Homeland Security", "Veterans' Affairs"], "al-green": ["Financial Services", "Homeland Security"], "michael-t-mccaul": ["Foreign Affairs", "Homeland Security — Chair"], "august-pfluger": ["Homeland Security", "Energy and Commerce"], "craig-a-goldman": ["Energy and Commerce"], "ronny-jackson": ["Agriculture", "Armed Services", "Foreign Affairs", "Permanent Select Committee on Intelligence"], "randy-k-weber": ["Energy and Commerce", "Science, Space, and Technology"], "monica-de-la-cruz": ["Agriculture", "Financial Services"], "veronica-escobar": ["Appropriations", "Budget"], "pete-sessions": ["Financial Services", "Oversight and Government Reform"], "christian-d-menefee": ["Oversight and Government Reform", "Science, Space, and Technology"], "jodey-c-arrington": ["Budget — Chair", "Joint Economic Committee", "Ways and Means"], "joaquin-castro": ["Foreign Affairs", "Permanent Select Committee on Intelligence"], "chip-roy": ["Budget", "Judiciary", "Rules"], "troy-e-nehls": ["Judiciary", "Transportation and Infrastructure", "Select Subcommittee to Investigate the Remaining Questions Surrounding January 6, 2021"], "beth-van-duyne": ["Small Business", "Ways and Means"], "roger-williams": ["Financial Services", "Small Business — Chair"], "brandon-gill": ["Budget", "Oversight and Government Reform", "Judiciary"], "michael-cloud": ["Appropriations", "Oversight and Government Reform"], "henry-cuellar": ["Appropriations"], "sylvia-r-garcia": ["Financial Services", "Ethics"], "jasmine-crockett": ["Oversight and Government Reform", "Judiciary", "Select Subcommittee to Investigate the Remaining Questions Surrounding January 6, 2021"], "john-r-carter": ["Appropriations"], "julie-johnson": ["Foreign Affairs", "House Administration", "Homeland Security", "Joint Committee on the Library"], "marc-a-veasey": ["Energy and Commerce"], "vicente-gonzalez": ["Financial Services"], "greg-casar": ["Education and Workforce", "Oversight and Government Reform"], "brian-babin": ["Transportation and Infrastructure", "Science, Space, and Technology — Chair"], "lloyd-doggett": ["Budget", "Joint Committee on Taxation", "Ways and Means"], "wesley-hunt": ["Natural Resources", "Judiciary"], "blake-d-moore": ["Budget", "Ways and Means"], "celeste-maloy": ["Appropriations", "Natural Resources"], "mike-kennedy": ["Natural Resources", "Transportation and Infrastructure", "Science, Space, and Technology"], "burgess-owens": ["Education and Workforce", "Transportation and Infrastructure"], "robert-j-wittman": ["Armed Services", "Natural Resources — Chair", "Select Committee on the Strategic Competition Between the United States and the Chinese Communist Party"], "jennifer-a-kiggans": ["Armed Services", "Natural Resources", "Veterans' Affairs"], "robert-c-bobby-scott": ["Budget", "Education and Workforce"], "jennifer-l-mcclellan": ["Energy and Commerce"], "john-j-mcguire": ["Armed Services", "Oversight and Government Reform"], "ben-cline": ["Appropriations", "Budget", "Permanent Select Committee on Intelligence", "Judiciary"], "eugene-simon-vindman": ["Agriculture", "Armed Services"], "donald-s-beyer": ["Joint Economic Committee", "Ways and Means"], "h-morgan-griffith": ["House Administration", "Energy and Commerce", "Select Subcommittee to Investigate the Remaining Questions Surrounding January 6, 2021", "Rules"], "suhas-subramanyam": ["Oversight and Government Reform", "Ethics", "Science, Space, and Technology"], "james-r-walkinshaw": ["Oversight and Government Reform", "Homeland Security"], "becca-balint": ["Budget", "Judiciary"], "suzan-k-delbene": ["Ways and Means"], "rick-larsen": ["Transportation and Infrastructure"], "marie-gluesenkamp-perez": ["Appropriations"], "dan-newhouse": ["Agriculture", "Appropriations", "Select Committee on the Strategic Competition Between the United States and the Chinese Communist Party"], "michael-baumgartner": ["Education and Workforce", "Foreign Affairs", "Judiciary"], "emily-randall": ["Oversight and Government Reform", "Natural Resources"], "pramila-jayapal": ["Budget", "Foreign Affairs", "Judiciary"], "kim-schrier": ["Energy and Commerce"], "adam-smith": ["Armed Services"], "marilyn-strickland": ["Armed Services", "Transportation and Infrastructure"], "bryan-steil": ["Financial Services", "House Administration — Chair", "Joint Committee on the Library — Chair", "Joint Committee on Printing — Chair"], "pocan": ["Appropriations", "Foreign Affairs"], "derrick-van-orden": ["Agriculture", "Armed Services", "Veterans' Affairs"], "gwen-moore": ["Joint Economic Committee", "Ways and Means"], "scott-fitzgerald": ["Financial Services", "Judiciary"], "glenn-grothman": ["Budget", "Education and Workforce", "Oversight and Government Reform", "Judiciary"], "thomas-p-tiffany": ["Natural Resources", "Judiciary"], "tony-wied": ["Agriculture", "Transportation and Infrastructure", "Small Business"], "carol-d-miller": ["Ways and Means"], "riley-m-moore": ["Appropriations"], "harriet-m-hageman": ["Natural Resources", "Judiciary", "Select Subcommittee to Investigate the Remaining Questions Surrounding January 6, 2021"]};
  const HOU_COM_ES = {
    'Agriculture': 'Agricultura',
    'Appropriations': 'Asignaciones',
    'Armed Services': 'Servicios Armados',
    'Budget': 'Presupuesto',
    'Education and Workforce': 'Educación y Fuerza Laboral',
    'Energy and Commerce': 'Energía y Comercio',
    'Ethics': 'Ética',
    'Financial Services': 'Servicios Financieros',
    'Foreign Affairs': 'Asuntos Exteriores',
    'Homeland Security': 'Seguridad Nacional',
    'House Administration': 'Administración de la Cámara',
    'Joint Committee on Printing': 'Comité Conjunto de Imprenta',
    'Joint Committee on Taxation': 'Comité Conjunto de Tributación',
    'Joint Committee on the Library': 'Comité Conjunto de la Biblioteca',
    'Joint Economic Committee': 'Comité Económico Conjunto',
    'Judiciary': 'Judicial',
    'Natural Resources': 'Recursos Naturales',
    'Oversight and Government Reform': 'Supervisión y Reforma Gubernamental',
    'Permanent Select Committee on Intelligence': 'Comité Selecto Permanente de Inteligencia',
    'Rules': 'Reglas',
    'Science, Space, and Technology': 'Ciencia, Espacio y Tecnología',
    'Select Committee on the Strategic Competition Between the United States and the Chinese Communist Party': 'Comité Selecto sobre la Competencia Estratégica entre Estados Unidos y el Partido Comunista Chino',
    'Select Subcommittee to Investigate the Remaining Questions Surrounding January 6, 2021': 'Subcomité Selecto sobre el 6 de enero de 2021',
    'Small Business': 'Pequeñas Empresas',
    'Transportation and Infrastructure': 'Transporte e Infraestructura',
    "Veterans' Affairs": 'Asuntos de Veteranos',
    'Ways and Means': 'Medios y Arbitrios'
  };
  let houCloudKey = null;
  let houFadeTimer = null, houPinned = false;
  function paintHouse() {
    const wrap = $('#houseHemi');
    if (!wrap) return;
    const HOU_OUT_2027 = ["barry-moore", "david-schweikert", "andy-biggs", "juan-ciscomani", "james-gallagher", "kevin-kiley", "mike-thompson", "nancy-pelosi", "david-g-valadao", "julia-brownley", "young-kim", "darrell-issa", "diana-degette", "lauren-boebert", "jeff-crank", "gabe-evans", "john-b-larson", "neal-p-dunn", "cory-mills", "daniel-webster", "vern-buchanan", "byron-donalds", "frederica-s-wilson", "earl-l-buddy-carter", "mike-collins", "barry-loudermilk", "everton-blair", "mariannette-miller-meeks", "ashley-hinson", "zachary-nunn", "randy-feenstra", "robin-l-kelly", "danny-k-davis", "raja-krishnamoorthi", "janice-d-schakowsky", "victoria-spartz", "thomas-massie", "andy-barr", "julia-letlow", "cleo-fields", "seth-moulton", "steny-h-hoyer", "jared-f-golden", "bill-huizenga", "tom-barrett", "john-james", "haley-m-stevens", "shri-thanedar", "brad-finstad", "angie-craig", "ann-wagner", "sam-graves", "ryan-k-zinke", "gregory-f-murphy", "virginia-foxx", "addison-p-mcdowell", "richard-hudson", "chuck-edwards", "brad-knott", "tim-moore", "don-bacon", "chris-pappas", "jefferson-van-drew", "thomas-h-kean", "bonnie-watson-coleman", "mark-e-amodei", "nydia-m-velazquez", "daniel-s-goldman", "jerrold-nadler", "adriano-espaillat", "michael-lawler", "elise-m-stefanik", "max-l-miller", "michael-r-turner", "mike-carey", "brian-k-fitzpatrick", "dwight-evans", "ryan-mackenzie", "robert-p-bresnahan", "scott-perry", "nancy-mace", "ralph-norman", "dusty-johnson", "scott-desjarlais", "andrew-ogles", "john-w-rose", "steve-cohen", "morgan-luttrell", "al-green", "michael-t-mccaul", "monica-de-la-cruz", "jodey-c-arrington", "chip-roy", "jasmine-crockett", "julie-johnson", "marc-a-veasey", "lloyd-doggett", "wesley-hunt", "burgess-owens", "robert-j-wittman", "jennifer-a-kiggans", "dan-newhouse", "bryan-steil", "derrick-van-orden", "thomas-p-tiffany", "harriet-m-hageman"];
    // Composición electa 120.º Congreso (3 ene 2027): 435 = 260D/175R.
    // Los electos que ya son representantes (reelectos) no se duplican:
    // se deduplica por nombre normalizado (p. ej. Gregory Meeks /
    // Gregory W. Meeks) y Crenshaw sale (perdió TX-02 ante Toth).
    const repsHoy = PEOPLE.filter(p => p.title === 'U.S. Representative');
    const normName = n => n.replace(/\s*\([RDI]-[A-Z]{2}\)/, '').replace(/\b[A-Z]\.\s*/g, '').toLowerCase();
    const hoyNames = {}; repsHoy.forEach(p => { hoyNames[normName(p.name)] = 1; });
    const reps = senMode === 'ene'
      ? repsHoy.filter(p => HOU_OUT_2027.indexOf(p.key.replace(/^ex\|/, '')) === -1 && p.key.replace(/^ex\|/, '') !== 'crenshaw')
          .concat(PEOPLE.filter(p => p.title === 'U.S. Representative-elect' && !hoyNames[normName(p.name)]))
      : repsHoy;
    const partyOf = p => { const m = /\(([RDI])-[A-Z]{2}\)/.exec(p.name); return m ? m[1] : 'I'; };
    const stOf = p => { const m = /\([RDI]-([A-Z]{2})\)/.exec(p.name); return m ? m[1] : ''; };
    const HOU_LEADERS = senMode === 'ene' ? [
      { id: 'pete-aguilar', es: 'Whip mayoría', en: 'Majority Whip' },
      { id: 'katherine-m-clark', es: 'Líder mayoría', en: 'Majority Leader' },
      { id: 'jim-jordan', es: 'Líder minoría', en: 'Minority Leader' },
      { id: 'tom-emmer', es: 'Whip minoría', en: 'Minority Whip' }
    ] : [
      { id: 'hakeem-s-jeffries', es: 'Líder minoría', en: 'Minority Leader' },
      { id: 'katherine-m-clark', es: 'Whip minoría', en: 'Minority Whip' },
      { id: 'mike-johnson', es: 'Presidente de la Cámara', en: 'Speaker of the House' },
      { id: 'steve-scalise', es: 'Líder mayoría', en: 'Majority Leader' },
      { id: 'tom-emmer', es: 'Whip mayoría', en: 'Majority Whip' }
    ];
    const leaderIds = {}; HOU_LEADERS.forEach(l => { leaderIds[l.id] = l; });
    const idOf = p => p.key.replace(/^ex\|/, '');
    const leaders = HOU_LEADERS.map(l => reps.find(p => idOf(p) === l.id)).filter(Boolean);
    const ordinary = reps.filter(p => !leaderIds[idOf(p)]);
    const dem = ordinary.filter(p => partyOf(p) !== 'R');
    const rep = ordinary.filter(p => partyOf(p) === 'R');
    // Puestos ordinarios en arcos concéntricos (punticos pequeños).
    const nRows = 11, cx = 500, cy = 470;
    const radii = []; for (let i = 0; i < nRows; i++) radii.push(105 + i * 32);
    const wSum = radii.reduce((a, b) => a + b, 0);
    const counts = radii.map(r => Math.floor(ordinary.length * r / wSum));
    let rest = ordinary.length - counts.reduce((a, b) => a + b, 0);
    for (let i = nRows - 1; rest > 0; i = (i + nRows - 1) % nRows) { counts[i]++; rest--; }
    const seats = [];
    counts.forEach((n, ri) => {
      const r = radii[ri];
      for (let i = 0; i < n; i++) {
        const ang = Math.PI - (i + 0.5) * Math.PI / n;
        seats.push({ x: cx + r * Math.cos(ang), y: cy - r * Math.sin(ang), ang, row: ri });
      }
    });
    const byAngle = seats.slice().sort((a, b) => b.ang - a.ang);
    const left = byAngle.slice(0, dem.length), right = byAngle.slice(dem.length);
    const orderBlock = arr => arr.slice().sort((a, b) =>
      a.row - b.row || Math.abs(a.ang - Math.PI / 2) - Math.abs(b.ang - Math.PI / 2));
    const assign = [];
    orderBlock(left).forEach((s, i) => assign.push({ s, p: dem[i] }));
    orderBlock(right).forEach((s, i) => assign.push({ s, p: rep[i] }));
    const color = { R: '#d93a3a', D: '#14607c', I: '#8a8f98' };
    let svg = '<svg class="senh-svg" viewBox="0 0 1000 640" role="group" aria-label="' +
      esc(tx('Hemiciclo de la Cámara de Representantes', 'United States House of Representatives chamber')) + '">';
    svg += '<path class="senh-podium" d="M 430 470 A 70 70 0 0 1 570 470 Z"/>' +
      '<text class="senh-podium-t" x="500" y="456" text-anchor="middle">' +
      esc(tx('CÁMARA', 'HOUSE')) + '</text>';
    assign.forEach(({ s, p }) => {
      if (!p) return;
      svg += '<circle class="senh-seat" tabindex="0" role="button" data-key="' + esc(p.key) +
        '" cx="' + s.x.toFixed(1) + '" cy="' + s.y.toFixed(1) + '" r="8.5" fill="' + color[partyOf(p)] +
        '" aria-label="' + esc(p.name) + '"><title>' + esc(p.name) + '</title></circle>';
    });
    // Estrado mucho más ancho (15 dic 2026, orden de Juan): usa todo
    // el ancho en computador para que los cargos no se pisen; en
    // móvil el SVG escala completo, sin solapes.
    svg += '<rect class="senh-desk" x="15" y="488" width="970" height="140" rx="18"/>' +
      '<text class="senh-desk-t" x="500" y="518" text-anchor="middle">' +
      esc(tx('ESTRADO · MESA DIRECTIVA', 'DAIS · HOUSE LEADERSHIP')) + '</text>';
    leaders.forEach((p, i) => {
      const x = 500 + (i - (leaders.length - 1) / 2) * 192, y = 552;
      const l = leaderIds[idOf(p)];
      svg += '<circle class="senh-seat senh-leader" tabindex="0" role="button" data-key="' + esc(p.key) +
        '" cx="' + x + '" cy="' + y + '" r="25" fill="' + color[partyOf(p)] +
        '" aria-label="' + esc(p.name + ', ' + tx(l.es, l.en)) + '"><title>' + esc(p.name) + '</title></circle>' +
        '<text class="senh-leader-i" x="' + x + '" y="' + (y + 6) + '" text-anchor="middle">' + esc(initials(p.name)) + '</text>' +
        '<text class="senh-leader-n" x="' + x + '" y="' + (y + 42) + '" text-anchor="middle">' +
        esc(p.name.replace(/\s*\([RDI]-[A-Z]{2}\)/, '').split(' ').slice(-1)[0]) + '</text>' +
        '<text class="senh-leader-r" x="' + x + '" y="' + (y + 57) + '" text-anchor="middle">' +
        esc(tx(l.es, l.en)) + '</text>';
    });
    svg += '</svg>';
    const nR = reps.filter(p => partyOf(p) === 'R').length, nD = reps.filter(p => partyOf(p) === 'D').length,
      nI = reps.filter(p => partyOf(p) === 'I').length;
    wrap.innerHTML =
      // Un solo interruptor de periodo: el de Congreso (#orgCongModes).
      '<p class="senh-modenote">' + esc(senMode === 'ene'
        ? tx('Electos el 3 de noviembre de 2026 · 260 demócratas · 175 republicanos · Presidencia de la Cámara por definir',
             'Elected November 3, 2026 · 260 Democrats · 175 Republicans · Speaker to be determined')
        : tx('Composición vigente al 15 de diciembre de 2026', 'Composition in office as of December 15, 2026')) + '</p>' +
      '<div class="senh-search"><label class="senh-search-l" for="houSearch">' +
      esc(tx('Buscar representante', 'Search representative')) + '</label>' +
      '<input type="search" id="houSearch" class="senh-search-i" autocomplete="off" placeholder="' +
      esc(tx('Nombre, estado o partido…', 'Name, state or party…')) + '">' +
      '<div class="senh-results" id="houResults" hidden></div></div>' +
      '<div class="senh-counts">' +
      '<div class="senh-count senh-count-d"><b>' + nD + '</b><span>' + esc(tx('DEMÓCRATAS', 'DEMOCRATS')) + '</span></div>' +
      '<div class="senh-count senh-count-i"><b>' + nI + '</b><span>' + esc(tx('INDEPENDIENTES', 'INDEPENDENTS')) + '</span></div>' +
      '<div class="senh-count senh-count-r"><b>' + nR + '</b><span>' + esc(tx('REPUBLICANOS', 'REPUBLICANS')) + '</span></div>' +
      '</div>' + svg + comitesBtn('hou') +
      comitesHTML('hou', repsHoy, HOU_COMITES, HOU_STANDING, HOU_COM_ES) +
      staffersHTML('hou') +
      '<div class="senh-cloud" id="houCloud" hidden></div>';
    wireComites(wrap, 'hou');
    wireStaffers(wrap, 'hou');
    const cloud = $('#houCloud');
    const byKey = {}; reps.forEach(p => { byKey[p.key] = p; });
    function showCloud(p, seatEl) {
      houCloudKey = p.key;
      const st = SEN_STATES[stOf(p)] || stOf(p);
      const role = p.dep || tx('Representante por ', 'Representative for ') + st;
      const coms = HOU_COMITES[idOf(p)] || [];
      cloud.innerHTML =
        '<button type="button" class="senh-x" aria-label="' + esc(tx('Cerrar', 'Close')) + '">✕</button>' +
        (p.photo ? '<img class="senh-ph" src="' + p.photo + '" alt="">'
                 : '<div class="senh-phx">' + esc(initials(p.name)) + '</div>') +
        '<div class="senh-nm">' + esc(p.name) + '</div>' +
        '<div class="senh-st">' + esc(tx('Representa a ', 'Represents ') + st) + '</div>' +
        '<div class="senh-role">' + esc(role) + '</div>' +
        '<div class="senh-btns">' +
        '<button type="button" class="senh-btn senh-btn-p" id="houBtnPerfil">' +
          esc(tx('Ver o descargar perfil', 'View or download profile')) + '</button>' +
        '<button type="button" class="senh-btn" id="houBtnComite">' +
          esc(tx('Ver comité', 'View committee')) + '</button>' +
        (staffersForMember(p).length
          ? '<button type="button" class="senh-btn" id="houBtnStaff">' +
            esc(tx('Ver staffers', 'View staffers')) + ' (' + staffersForMember(p).length + ')</button>' : '') +
        '</div>' +
        '<div class="senh-coms" id="houComs" hidden>' +
        (coms.length
          ? '<b>' + esc(tx('Comités (Committee)', 'Committees')) + '</b><ul>' +
            coms.map(c => {
              const base = c.replace(' — Chair', '');
              const label = uiLang === 'es' && HOU_COM_ES[base] ? HOU_COM_ES[base] + ' (' + base + ')' : base;
              return '<li>' + esc(label + (c.indexOf('— Chair') !== -1 ? tx(' — presidente', ' — Chair') : '')) + '</li>';
            }).join('') + '</ul>'
          : esc(senMode === 'ene'
              ? tx('Asignación de comités del 120.º Congreso aún no publicada.', '120th Congress committee assignment not yet published.')
              : tx('Sin asignación de comités en la lista oficial del Clerk (liderazgo de la Cámara).',
                   'No committee assignment in the official Clerk list (House leadership).'))) +
        '</div><div class="senh-coms" id="houStaff" hidden>' + memberStaffersHTML(p) + '</div>';
      clearTimeout(houFadeTimer); cloud.classList.remove('senh-fade');
      cloud.hidden = false;
      const wr = wrap.getBoundingClientRect(), sr = seatEl.getBoundingClientRect();
      const cw = cloud.offsetWidth, ch = cloud.offsetHeight;
      let x = sr.left - wr.left + sr.width / 2 - cw / 2;
      let y = sr.top - wr.top - ch - 12;
      if (y < 0) y = sr.top - wr.top + sr.height + 12;
      x = Math.max(4, Math.min(x, wr.width - cw - 4));
      cloud.style.left = x + 'px'; cloud.style.top = y + 'px';
      cloud.querySelector('.senh-x').addEventListener('click', hideCloud);
      $('#houBtnPerfil').addEventListener('click', () => openProfile(p.key));
      $('#houBtnComite').addEventListener('click', () => { $('#houComs').hidden = !$('#houComs').hidden; });
      const houBtnStaff = $('#houBtnStaff');
      if (houBtnStaff) houBtnStaff.addEventListener('click', () => {
        const el = $('#houStaff'); el.hidden = !el.hidden; wireStfChips(el);
      });
      wrap.querySelectorAll('.senh-seat').forEach(el =>
        el.classList.toggle('senh-on', el.dataset.key === p.key));
    }
    function hideCloud() {
      clearTimeout(houFadeTimer); houPinned = false;
      houCloudKey = null; cloud.hidden = true; cloud.classList.remove('senh-fade');
      wrap.querySelectorAll('.senh-seat.senh-on').forEach(el => el.classList.remove('senh-on'));
    }
    wrap.querySelectorAll('.senh-seat').forEach(el => {
      const p = byKey[el.dataset.key];
      el.addEventListener('mouseenter', () => { houPinned = false; showCloud(p, el); });
      el.addEventListener('mouseleave', () => {
        if (houPinned) return;
        clearTimeout(houFadeTimer);
        houFadeTimer = setTimeout(() => {
          if (cloud.matches(':hover')) return;
          cloud.classList.add('senh-fade');
          houFadeTimer = setTimeout(hideCloud, 280);
        }, 120);
      });
      el.addEventListener('focus', () => showCloud(p, el));
      el.addEventListener('click', e => {
        e.stopPropagation();
        if (houCloudKey === p.key && !cloud.hidden && houPinned) hideCloud();
        else { houPinned = true; showCloud(p, el); }
      });
    });
    cloud.addEventListener('click', e => e.stopPropagation());
    cloud.addEventListener('mouseenter', () => { clearTimeout(houFadeTimer); cloud.classList.remove('senh-fade'); });
    cloud.addEventListener('mouseleave', () => {
      if (houPinned) return;
      cloud.classList.add('senh-fade');
      houFadeTimer = setTimeout(hideCloud, 280);
    });
    wrap.addEventListener('click', hideCloud);
    const houInput = $('#houSearch'), houRes = $('#houResults');
    const norm = t => (t || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
    const partyTerms = { R: 'r republicano republicanos republican republicans gop',
      D: 'd democrata democratas democrat democrats',
      I: 'i independiente independientes independent independents' };
    function houMatches(q) {
      q = norm(q).trim(); if (!q) return [];
      return reps.filter(p => {
        const hay = norm(p.name + ' ' + (SEN_STATES[stOf(p)] || '') + ' ' + stOf(p) +
          ' ' + partyTerms[partyOf(p)]);
        return q.split(/\s+/).every(w => hay.indexOf(w) !== -1);
      });
    }
    function houPick(p) {
      const el = wrap.querySelector('.senh-seat[data-key="' + p.key + '"]');
      if (!el) return;
      houRes.hidden = true;
      wrap.querySelectorAll('.senh-seat').forEach(x => x.classList.remove('senh-dim', 'senh-found'));
      el.classList.add('senh-found');
      el.scrollIntoView({ block: 'center', behavior: 'smooth' });
      setTimeout(() => { houPinned = true; showCloud(p, el); }, 250);
    }
    houInput.addEventListener('click', e => e.stopPropagation());
    houInput.addEventListener('input', () => {
      const ms = houMatches(houInput.value);
      const keys = {}; ms.forEach(p => { keys[p.key] = 1; });
      wrap.querySelectorAll('.senh-seat').forEach(el => {
        el.classList.toggle('senh-dim', !!houInput.value.trim() && !keys[el.dataset.key]);
        el.classList.remove('senh-found');
      });
      if (!houInput.value.trim()) { houRes.hidden = true; houRes.innerHTML = ''; return; }
      houRes.innerHTML = ms.length
        ? ms.slice(0, 12).map(p => '<button type="button" class="senh-res" data-key="' + esc(p.key) + '">' +
            '<span class="senh-dot senh-dot-' + partyOf(p).toLowerCase() + '"></span>' +
            esc(p.name) + ' · ' + esc(SEN_STATES[stOf(p)] || stOf(p)) + '</button>').join('')
        : '<div class="senh-nores">' + esc(tx('Sin resultados', 'No results')) + '</div>';
      houRes.hidden = false;
      houRes.querySelectorAll('.senh-res').forEach(b =>
        b.addEventListener('click', e => { e.stopPropagation(); houPick(byKey[b.dataset.key]); }));
    });
    houInput.addEventListener('keydown', e => {
      if (e.key === 'Enter') { const ms = houMatches(houInput.value); if (ms.length) houPick(ms[0]); }
      if (e.key === 'Escape') { houInput.value = ''; houInput.dispatchEvent(new Event('input')); hideCloud(); }
    });
  }
  function syncCongModes() {
    document.querySelectorAll('[data-congmode]').forEach(b => {
      b.classList.toggle('on', b.dataset.congmode === senMode);
      b.textContent = b.dataset.congmode === 'hoy' ? tx('Hoy', 'Today')
        : tx('Desde el 3 de enero de 2027', 'From January 3, 2027');
    });
  }
  document.querySelectorAll('[data-congmode]').forEach(b => b.addEventListener('click', () => {
    if (senMode !== b.dataset.congmode) {
      senMode = b.dataset.congmode; syncCongModes();
      if (!$('#orgSenateWrap').hidden) paintSenate();
      if (!$('#orgHouseWrap').hidden) paintHouse();
    }
  }));
  function showUSSub(which) {
    // United States: «Organigrama» y «Congreso» (15 dic 2026, orden de
    // Juan); de Congreso se desprenden Senado y Cámara de
    // Representantes, sin abrir ninguno directamente.
    usSub = which;
    $('#orgSubChart').classList.toggle('on', which === 'chart');
    $('#orgSubCongress').classList.toggle('on', which === 'congress');
    $('#orgCongSub').hidden = which !== 'congress';
    // El interruptor de periodo aparece solo tras oprimir Congreso:
    // ni en «Escoge un país» ni solo en Estados Unidos (15 dic 2026).
    const cm = $('#orgCongModes'); if (cm) { cm.hidden = which !== 'congress'; syncCongModes(); }
    $('#orgUSWrap').hidden = which !== 'chart';
    $('#orgSenateWrap').hidden = true;
    $('#orgHouseWrap').hidden = true;
    $('#orgCOWrap').hidden = true;
    $('#orgSenadoWrap').hidden = true;
    $('#orgCamaraWrap').hidden = true; $('#orgCOCongSub').hidden = true;
    ['orgSubSenate', 'orgSubHouse'].forEach(id => document.getElementById(id).classList.remove('on'));
    if (which === 'chart') {
      const fr = $('#frameOrganigrama');
      if (fr) requestAnimationFrame(() => {
        sizeFrame(fr);
        try { if (fr.contentWindow && fr.contentWindow.__fitGeneral) fr.contentWindow.__fitGeneral(); } catch (e) {}
        setTimeout(() => sizeFrame(fr), 80);
      });
    }
  }
  function showCongSub(which) {
    $('#orgSubSenate').classList.toggle('on', which === 'senate');
    $('#orgSubHouse').classList.toggle('on', which === 'house');
    $('#orgSenateWrap').hidden = which !== 'senate';
    $('#orgHouseWrap').hidden = which !== 'house';
    if (which === 'senate') paintSenate(); else paintHouse();
  }
  // Colombia replica el modelo (15 dic 2026, orden de Juan): subbotones
  // «Org Chart» (ministerios) y «Senado» (primer borrador).
  let coSub = 'chart';
  function showCOSub(which) {
    coSub = which;
    // Colombia (16 dic 2026, estructura de Juan): Ejecutivo (ministerios)
    // y Legislativo (Senado y Cámara de Representantes de Colombia);
    // nunca Senado/Cámara/Hoy/3-ene-2027 de EE.UU.
    ['orgUSWrap','orgSenateWrap','orgHouseWrap','orgCongSub','orgCongModes'].forEach(id => { document.getElementById(id).hidden = true; });
    ['orgSubChart','orgSubCongress','orgSubSenate','orgSubHouse'].forEach(id => document.getElementById(id).classList.remove('on'));
    $('#orgSubCOChart').classList.toggle('on', which === 'chart');
    $('#orgSubCOCongreso').classList.toggle('on', which === 'congreso');
    $('#orgCOCongSub').hidden = which !== 'congreso';
    $('#orgCOWrap').hidden = which !== 'chart';
    if (which !== 'congreso') { $('#orgSenadoWrap').hidden = true; $('#orgCamaraWrap').hidden = true;
      ['orgSubCOSenado','orgSubCOCamara'].forEach(id => document.getElementById(id).classList.remove('on')); }
    if (which === 'chart') paintColMin();
  }
  function showCOCongSub(which) {
    $('#orgSubCOSenado').classList.toggle('on', which === 'senado');
    $('#orgSubCOCamara').classList.toggle('on', which === 'camara');
    $('#orgSenadoWrap').hidden = which !== 'senado';
    $('#orgCamaraWrap').hidden = which !== 'camara';
    if (which === 'camara') paintCamaraCO();
  }
  function paintCamaraCO() {
    const el = $('#camaraCO'); if (!el) return;
    const card = (n, r, p) => '<div class="sen-co-card"><div class="sen-co-name">' + n + '</div><div class="sen-co-role">' + r + '</div>' + (p ? '<div class="sen-co-party">' + p + '</div>' : '') + '</div>';
    const banc = [['Pacto Histórico',43],['Centro Democrático',30],['Partido Liberal',24],['Partido Conservador',20],['CITREP (curules de paz)',16],['Partido de la U',13],['Cambio Radical',12],['Alianza Verde',7],['Partido Demócrata Colombiano',3],['ASI',2],['Colombia Renaciente',2],['Creemos',2],['Nuevo Liberalismo',2],['Salvación Nacional',1],['MIRA',1],['La Fuerza',1],['El Naranjo',1],['MAIS',1],['Unidad en Minga',1],['No reglamentado (raizal)',1]];
    el.innerHTML = '<p class="sub sen-sub">' + tx('Cámara de Representantes de Colombia · periodo 2026–2030 · 183 representantes · primer borrador','House of Representatives of Colombia · 2026–2030 term · 183 representatives · first draft') + '</p>' +
      '<div class="gname"><span>' + tx('Mesa directiva 2026–2027','Board of Directors 2026–2027') + '</span></div><div class="sen-co-grid">' +
      card('Nicolás Barguil', tx('Presidente de la Cámara','President of the House'), 'Partido Conservador · Córdoba') +
      card('Simón Molina', tx('Primer vicepresidente','First Vice President'), 'Creemos · Antioquia') +
      card('Erick Velasco', tx('Segundo vicepresidente','Second Vice President'), 'Pacto Histórico · Nariño') +
      card('Miguel Ángel Sánchez', tx('Secretario general','Secretary General'), 'Partido Liberal') + '</div>' +
      '<div class="gname"><span>' + tx('Composición por bancada (183)','Composition by caucus (183)') + '</span></div><div class="sen-co-grid">' +
      banc.map(b => card(b[0], b[1] + ' ' + tx('curules','seats'), '')).join('') + '</div>' +
      '<p class="sub sen-sub">' + tx('161 circunscripción territorial, 16 CITREP, 2 afrodescendientes, 1 indígena, 1 colombianos en el exterior, 1 raizal no electo y 1 Estatuto de la Oposición. Perfiles de los 183 representantes en construcción. Mesa: Cámara de Representantes, 21 de julio de 2026.','161 territorial, 16 CITREP peace seats, 2 Afro-Colombian, 1 Indigenous, 1 Colombians abroad, 1 Raizal seat not elected, and 1 Opposition Statute seat. Profiles of the 183 representatives under construction. Board: House of Representatives, July 21, 2026.') + '</p>';
  }
  // Pestañas por país: clic en Estados Unidos o Colombia pliega/
  // despliega sus botones dependientes; excluyentes entre países
  // (16 dic 2026, corrección de bug reportado por Juan).
  const orgOpen = { us: false, co: false };
  function showOrgChoice() {
    senMode = 'hoy'; usSub = 'chart'; coSub = 'chart';
    orgOpen.us = false; orgOpen.co = false;
    $('#orgTabUS').setAttribute('aria-expanded', 'false');
    $('#orgTabCO').setAttribute('aria-expanded', 'false');
    ['orgTabUS', 'orgTabCO', 'orgSubChart', 'orgSubCongress', 'orgSubSenate', 'orgSubHouse', 'orgSubCOChart', 'orgSubCOCongreso', 'orgSubCOSenado', 'orgSubCOCamara']
      .forEach(id => document.getElementById(id).classList.remove('on'));
    ['orgUSSub', 'orgCongSub', 'orgCongModes', 'orgCOSub', 'orgCOCongSub', 'orgUSWrap', 'orgSenateWrap', 'orgHouseWrap', 'orgCOWrap', 'orgSenadoWrap', 'orgCamaraWrap']
      .forEach(id => { document.getElementById(id).hidden = true; });
    const hint = $('#orgChoiceHint'); if (hint) hint.hidden = false;
  }
  function showOrgTab(which) {
    const us = which === 'us';
    const tab = $(us ? '#orgTabUS' : '#orgTabCO');
    const sub = $(us ? '#orgUSSub' : '#orgCOSub');
    if (orgOpen[which]) {
      // Plegar: se ocultan los botones dependientes de este país y su
      // contenido; el otro país queda como estaba.
      orgOpen[which] = false;
      sub.hidden = true;
      tab.classList.remove('on');
      tab.setAttribute('aria-expanded', 'false');
      if (us) {
        ['orgCongSub', 'orgCongModes', 'orgUSWrap', 'orgSenateWrap', 'orgHouseWrap']
          .forEach(id => { document.getElementById(id).hidden = true; });
        ['orgSubChart', 'orgSubCongress', 'orgSubSenate', 'orgSubHouse']
          .forEach(id => document.getElementById(id).classList.remove('on'));
      } else {
        ['orgCOWrap', 'orgSenadoWrap', 'orgCamaraWrap', 'orgCOCongSub']
          .forEach(id => { document.getElementById(id).hidden = true; });
        ['orgSubCOChart', 'orgSubCOCongreso', 'orgSubCOSenado', 'orgSubCOCamara']
          .forEach(id => document.getElementById(id).classList.remove('on'));
      }
      const hint = $('#orgChoiceHint');
      if (hint) hint.hidden = orgOpen.us || orgOpen.co;
      return;
    }
    // Desplegar: pestañas excluyentes (16 dic 2026, bug reportado por
    // Juan): abrir un país pliega el otro por completo, para que en
    // Colombia nunca queden visibles Senado/Cámara/Hoy/3-ene-2027 de
    // EE.UU. ni viceversa.
    const other = us ? 'co' : 'us';
    if (orgOpen[other]) {
      orgOpen[other] = false;
      $(us ? '#orgCOSub' : '#orgUSSub').hidden = true;
      const otab = $(us ? '#orgTabCO' : '#orgTabUS');
      otab.classList.remove('on');
      otab.setAttribute('aria-expanded', 'false');
      if (us) {
        ['orgCOWrap', 'orgSenadoWrap', 'orgCamaraWrap', 'orgCOCongSub']
          .forEach(id => { document.getElementById(id).hidden = true; });
        ['orgSubCOChart', 'orgSubCOCongreso', 'orgSubCOSenado', 'orgSubCOCamara']
          .forEach(id => document.getElementById(id).classList.remove('on'));
      } else {
        ['orgCongSub', 'orgCongModes', 'orgUSWrap', 'orgSenateWrap', 'orgHouseWrap']
          .forEach(id => { document.getElementById(id).hidden = true; });
        ['orgSubChart', 'orgSubCongress', 'orgSubSenate', 'orgSubHouse']
          .forEach(id => document.getElementById(id).classList.remove('on'));
      }
    }
    orgOpen[which] = true;
    sub.hidden = false;
    tab.classList.add('on');
    tab.setAttribute('aria-expanded', 'true');
    const hint = $('#orgChoiceHint'); if (hint) hint.hidden = true;
  }
  $('#orgTabUS').addEventListener('click', () => showOrgTab('us'));
  $('#orgTabCO').addEventListener('click', () => showOrgTab('co'));
  $('#orgSubChart').addEventListener('click', () => showUSSub('chart'));
  $('#orgSubCongress').addEventListener('click', () => showUSSub('congress'));
  $('#orgSubSenate').addEventListener('click', () => showCongSub('senate'));
  $('#orgSubHouse').addEventListener('click', () => showCongSub('house'));
  $('#orgSubCOChart').addEventListener('click', () => showCOSub('chart'));
  $('#orgSubCOCongreso').addEventListener('click', () => showCOSub('congreso'));
  $('#orgSubCOSenado').addEventListener('click', () => showCOCongSub('senado'));
  $('#orgSubCOCamara').addEventListener('click', () => showCOCongSub('camara'));
  // Estado inicial: solo «Escoge un país», sin vista ni selección.
  showOrgChoice();
  $('#tileInformes').addEventListener('click', () => {
    const fr = $('#frameInformes');
    const view = document.getElementById(PANEL_VIEWS.informes);
    // El iframe del panel puede estar en una sub-página (el mapa solo de
    // Shield o la página de Zeus): en ese caso el tile debe volver a
    // Informes completo, no cerrar el panel (showPanel alterna: si el
    // panel ya está abierto, lo cierra — ese era el fallo verificado en
    // vivo el 30 nov 2026: desde la página de Zeus el tile cerraba el
    // panel en vez de abrir Informes).
    const src = (fr && fr.getAttribute('src')) || '';
    const isSub = src.indexOf('mapa-a3c.html') !== -1 || src.indexOf('zeus.html') !== -1 || src.indexOf('gco.html') !== -1;
    if (isSub && view && !view.hidden) {
      // El panel ya estaba abierto en una sub-página: recargar el iframe
      // con Informes completo y subir arriba del panel CUANDO termine de
      // cargar. Hacer el scroll antes no sirve: la recarga se lo come.
      fr.addEventListener('load', () => {
        setTimeout(() => {
          const s2 = (fr.getAttribute('src') || '');
          if (s2.indexOf('mapa-a3c.html') === -1 && s2.indexOf('zeus.html') === -1 && s2.indexOf('gco.html') === -1) view.scrollIntoView({ block: 'start' });
        }, 300);
      }, { once: true });
      fr.src = 'informes.html?v=14';
      return;
    }
    if (isSub) fr.src = 'informes.html?v=14';
    showPanel('informes');
  });
  $('#tileAlianzas').addEventListener('click', () => showPanel('alianzas'));

  // ---------- Alianzas (30 nov 2026, orden de Juan) ----------
  // Botón «Alianzas» en la página de inicio: despliega sus botones.
  // La lista es un arreglo para agregar más alianzas sin tocar el HTML:
  // cada una trae nombre, subtítulo en ES/EN y acción. Con acción se abre
  // ese panel; sin acción el botón queda sin destino. `pronto: true`
  // marca los que vienen («Próximamente»).
  // (30 nov 2026 ~12:01 EST, corrección de Juan: el botón Shield SÍ sirve
  // y abre el panel de Informes, su destino original. Lo que NO se despliega
  // al darle clic a la barra de Alianzas es Informes: solo se habilita la
  // pestaña de Alianzas. La corrección del 11:47 que lo dejaba sin destino
  // fue una mala lectura mía de su orden.)
  // Rediseño 21 dic 2026 (orden de Juan Pablo, cotejo con la transcripción
  // de Protegiendo las Américas, 9 dic 2026): Tayrona es la estrategia
  // paraguas (diapositivas del Ministro de Defensa) y de ella se desprenden
  // cuatro estrategias, una por dominio y por fuerza: Paya (tierra,
  // Ejército), ORION (mar, Armada), Zeus (aire, Fuerza Aeroespacial) y
  // Esmeralda Plus (Policía). GCO, USCAP y Shield of the Americas no son
  // dominios de Tayrona: son alianzas que la refuerzan (inteligencia,
  // cooperación triangular y marco regional A3C).
  const ALIANZAS = [
    { id: 'paya', nombre: 'Estrategia Paya', dominio: ['TIERRA', 'LAND'], sub: ['Ejército Nacional · Ataca el narcotráfico en su origen: precursores, laboratorios y rutas terrestres', 'National Army · Attacks drug trafficking at its origin: precursors, laboratories and land routes'], img: 'img/escudo-ejercito.png' },
    { id: 'orion', nombre: 'ORION', dominio: ['MAR', 'SEA'], sub: ['Armada de Colombia · 67 países, 132 instituciones y 10 organizaciones multilaterales', 'Colombian Navy · 67 countries, 132 institutions and 10 multilateral organizations'], img: 'img/orion.png' },
    { id: 'zeus', nombre: 'Zeus', dominio: ['AIRE', 'AIR'], sub: ['Fuerza Aeroespacial Colombiana · 42 países y 23 agencias niegan el espacio aéreo al narcotráfico', 'Colombian Aerospace Force · 42 countries and 23 agencies deny airspace to drug trafficking'], img: 'img/escudo-fac.png' },
    { id: 'esmeralda', nombre: 'Esmeralda Plus', dominio: ['POLICÍA', 'POLICE'], sub: ['Policía Nacional · Desarticula organizaciones: finanzas, infraestructura y control territorial, en cerca de 20 países', 'National Police · Dismantles organizations: finances, infrastructure and territorial control, in nearly 20 countries'], img: 'img/escudo-policia.png' },
  ];
  const ALIANZAS_REFUERZO = [
    { id: 'gco', nombre: 'GCO', sub: ['Inteligencia · Grupo Conjunto contra el Crimen Organizado: de 6 a 11 países desde 2023, información en tiempo real', 'Intelligence · Joint Group against Organized Crime: from 6 to 11 countries since 2023, real-time information'], img: 'img/escudo-policia.png' },
    { id: 'uscap', nombre: 'USCAP', sub: ['Cooperación triangular · Más de 64.000 funcionarios capacitados de 16 países, con apoyo de EE. UU.', 'Triangular cooperation · More than 64,000 officials trained from 16 countries, with U.S. support'], img: 'img/uscap.png' },
    { id: 'shield', nombre: 'Shield of the Americas', sub: ['Marco regional · Coalición contra los Cárteles de las Américas (A3C): Colombia como proveedor de capacidades', 'Regional framework · Americas Counter Cartel Coalition (A3C): Colombia as a provider of capabilities'], img: 'img/shield-americas.png' },
  ];
  function alzBtn(a, cls) {
    const i = uiLang === 'en' ? 1 : 0;
    return '<button type="button" class="alz-btn ' + cls + '" data-alz="' + a.id + '">' +
      (a.dominio ? '<span class="alz-dom">' + esc(a.dominio[i]) + '</span>' : '') +
      (a.img ? '<img class="alz-ico" src="' + esc(a.img) + '" alt="">' : '') +
      '<span class="alz-n">' + esc(a.nombre) + '</span>' +
      '<span class="alz-s">' + esc(a.sub[i]) + '</span></button>';
  }
  function renderAlianzas() {
    const host = $('#alzList');
    if (!host) return;
    const en = uiLang === 'en';
    host.innerHTML =
      '<button type="button" class="alz-tayrona" data-alz="tayrona">' +
        '<span class="alz-tay-tag">' + (en ? 'UMBRELLA STRATEGY' : 'ESTRATEGIA PARAGUAS') + '</span>' +
        '<span class="alz-tay-n">Tayrona</span>' +
        '<span class="alz-tay-s">' + (en
          ? 'One single operation of the Military Forces and the National Police against transnational criminal and drug-trafficking organizations, with no gaps between land, sea, air and police. Four strategies branch out from Tayrona, one per domain and per force:'
          : 'Una sola operación de las Fuerzas Militares y la Policía Nacional contra las organizaciones criminales transnacionales y de narcotráfico, sin huecos entre tierra, mar, aire y Policía. De Tayrona se desprenden cuatro estrategias, una por dominio y por fuerza:') + '</span>' +
        '<span class="alz-tay-ver">' + (en ? 'See the Tayrona architecture →' : 'Ver la arquitectura Tayrona →') + '</span>' +
      '</button>' +
      '<div class="alz-ramas" aria-hidden="true"><span></span><span></span><span></span><span></span></div>' +
      '<div class="alz-dominios">' + ALIANZAS.map(a => alzBtn(a, 'alz-dom-btn')).join('') + '</div>' +
      '<h3 class="alz-ref-h">' + (en ? 'Alliances that reinforce Tayrona' : 'Alianzas que refuerzan a Tayrona') + '</h3>' +
      '<p class="alz-ref-s">' + (en
        ? 'They are not Tayrona domains: they add intelligence, triangular cooperation and the regional framework.'
        : 'No son dominios de Tayrona: aportan inteligencia, cooperación triangular y el marco regional.') + '</p>' +
      '<div class="alz-refuerzos">' + ALIANZAS_REFUERZO.map(a => alzBtn(a, 'alz-ref-btn')).join('') + '</div>';
    host.querySelectorAll('[data-alz]').forEach(b => {
      b.addEventListener('click', () => {
        const id = b.getAttribute('data-alz');
        if (id === 'tayrona') { openAlianzaPage('tayrona.html?v=1'); return; }
        if (id === 'shield') { openShieldMap(); return; }
        if (id === 'zeus') { openZeus(); return; }
        if (id === 'gco') { openGco(); return; }
        if (id === 'orion') { openOrion(); return; }
        if (id === 'uscap' || id === 'paya' || id === 'esmeralda') { openAlianzaPage(id + '.html?v=2'); return; }
      });
    });
  }
  renderAlianzas();

  // ---------- Shield of the Americas: solo el mapa interactivo ----------
  // (30 nov 2026, orden de Juan: que se despliegue únicamente la sección
  // del mapa, no todo Informes.) El iframe del panel muestra la página
  // propia mapa-a3c.html, que solo tiene esa sección (mismo mapa, mismas
  // fichas y misma burbuja del gobernante que en Informes).
  function openShieldMap() {
    const fr = $('#frameInformes');
    if (fr) {
      const target = 'mapa-a3c.html?v=1';
      if ((fr.getAttribute('src') || '') !== target) fr.src = target;
    }
    showPanel('informes');
  }

  // ---------- Zeus: su página con la Estrategia Zeus ----------
  // (30 nov 2026, orden de Juan: se escribe Zeus, no ZEUZ, y el botón
  // lleva la información filtrada y reescrita de Zeus Arcano 2025 y Zeus
  // Guyana 2026.) El iframe del panel muestra la página propia zeus.html.
  function openZeus() {
    const fr = $('#frameInformes');
    if (fr) {
      const target = 'zeus.html?v=2';
      if ((fr.getAttribute('src') || '') !== target) fr.src = target;
    }
    showPanel('informes');
  }

  // ---------- GCO: su página con el Grupo Conjunto contra el Crimen Organizado ----------
  // (1 dic 2026, orden de Juan: botón GCO como aliado, al estilo de Shield
  // of the Americas y Zeus.) El iframe del panel muestra la página propia gco.html.
  function openGco() {
    const fr = $('#frameInformes');
    if (fr) {
      const target = 'gco.html?v=2';
      if ((fr.getAttribute('src') || '') !== target) fr.src = target;
    }
    showPanel('informes');
  }

  // ---------- ORION: su página con la Estrategia Multinacional Orión ----------
  // (1 dic 2026, orden de Juan: botón ORION como aliado, al estilo de Shield
  // of the Americas, Zeus y GCO, con su emblema img/orion.png; la página
  // propia orion.html trae Orión XIV y Orión XV, los centros permanentes
  // y la convergencia criminal, en ES/EN.) El iframe del panel muestra la
  // página propia orion.html.
  function openOrion() {
    const fr = $('#frameInformes');
    if (fr) {
      const target = 'orion.html?v=2';
      if ((fr.getAttribute('src') || '') !== target) fr.src = target;
    }
    showPanel('informes');
  }

  // ---------- USCAP, Paya y Esmeralda Plus (4 dic 2026, imagen de Juan) ----------
  function openAlianzaPage(target) {
    const fr = $('#frameInformes');
    if (fr && (fr.getAttribute('src') || '') !== target) fr.src = target;
    showPanel('informes');
  }

  // ---------- Botones de filtro por organización dentro de la lista ----------
  // (30 nov 2026, orden de Juan: los botones de think tanks salen de la
  // portada de Perfiles y solo se ven al abrir la categoría; las demás
  // categorías traen botones iguales con sus organizaciones.) En Centros
  // el título es «Alianzas de la Embajada» y los botones son los 14 think
  // tanks con registros en eventos (ALIANZAS_EMB); en las demás categorías
  // el título es «Organizaciones» y los botones son las organizaciones de
  // la categoría (las mismas opciones del desplegable #fsub, en su orden).
  // Se pinta al abrir cada categoría (openCat) y al cambiar de idioma
  // (el cambio de idioma reabre la categoría). C4ADS tiene registros en
  // el evento pero aún no tiene perfiles en el Repositorio, por eso no va
  // en la lista de Centros.
  const ALIANZAS_EMB = [
    'Atlantic Council', 'America First Policy Institute', 'RAND Corporation',
    'Americas Society / Council of the Americas', 'Center for Strategic and International Studies',
    'International Republican Institute', 'Center for a New American Security',
    'Center for American Progress', 'The Chertoff Group', 'The Cohen Group',
    'Heritage Foundation', 'Hudson Institute', 'Meridian International Center',
    'National Democratic Institute',
  ];
  function renderCatBtns() {
    const sec = $('#catBtnsSec'), host = $('#catBtnsList'), h = $('#catBtnsH');
    if (!sec || !host || !h) return;
    if (!curCat || $('#listview').hidden) { sec.hidden = true; return; }
    // En Edificio Colombia las organizaciones viven bajo «Pisos».
    if (SUB_EDIF.includes(curCat)) { sec.hidden = true; return; }
    const isCentros = curCat === 'centros';
    h.textContent = isCentros ? tx('Alianzas de la Embajada', 'Embassy Alliances')
                              : tx('Organizaciones', 'Organizations');
    const orgs = isCentros ? ALIANZAS_EMB.slice()
                           : Array.from($('#fsub').options).slice(1).map(o => o.value);
    host.innerHTML = '<button type="button" class="alzemb-btn on" data-org="">' + esc(tx('Todos', 'All')) + '</button>' +
      orgs.map(o => '<button type="button" class="alzemb-btn" data-org="' + esc(o) + '">' + esc(o) + '</button>').join('');
    host.querySelectorAll('.alzemb-btn').forEach(b => b.addEventListener('click', () => {
      host.querySelectorAll('.alzemb-btn').forEach(x => x.classList.remove('on'));
      b.classList.add('on');
      const sel = $('#fsub');
      if (sel) { sel.value = b.getAttribute('data-org'); onSubChange(); }
    }));
    sec.hidden = false;
  }

  // ---------- Pisos de Edificio Colombia (edificio interactivo) ----------
  // (3 dic 2026, orden de Juan: secciones y organizaciones bajo un solo
  // título, «Pisos», según el edificio; el piso clicado filtra la lista
  // y la lista se agrupa por piso. La animación es CSS: el piso activo
  // se marca en azul con su número en amarillo y la lista entra con un
  // fundido. Colores de la página: --blue, --blue2, --bg, --line.)
  function pisoHas(p, pisoId) {
    const f = PISOS_EDIF.find(x => x.id === pisoId);
    if (!f || !f.cats.includes(p.cat)) return false;
    if (p.piso) return p.piso === pisoId;
    if (f.explicit) return false;
    if (f.org && p.org !== f.org) return false;
    const t = (p.title || '').toLowerCase();
    if (f.titleHas && !t.includes(f.titleHas)) return false;
    if (f.titleNot && t.includes(f.titleNot)) return false;
    return true;
  }
  function pisoPeople(f) {
    return SUB_EDIF.flatMap(id => inCat(id)).filter(p => pisoHas(p, f.id));
  }
  function pisoTitle(f) {
    return (uiLang === 'en' ? f.piso_en : f.piso) + ' · ' + (uiLang === 'en' ? f.name_en : f.name);
  }
  function pisoDeCat(catId) {
    if (catId === 'embajada') return null;
    const f = PISOS_EDIF.find(x => x.cats.includes(catId));
    return f ? f.id : null;
  }
  function animGroups() {
    const g = $('#groups');
    if (!g) return;
    g.classList.remove('pisos-anim');
    void g.offsetWidth;
    g.classList.add('pisos-anim');
  }
  function renderPisos() {
    const sec = $('#pisosSec'), h = $('#pisosH'), allBtn = $('#pisosAll'), bld = $('#pisosBld');
    if (!sec || !bld) return;
    if (!curCat || $('#listview').hidden || !SUB_EDIF.includes(curCat)) { sec.hidden = true; return; }
    if (h) h.textContent = tx('Pisos', 'Floors');
    const total = SUB_EDIF.reduce((a, id) => a + inCat(id).length, 0);
    if (allBtn) {
      allBtn.textContent = tx('Todos los pisos', 'All floors') + ' (' + total + ')';
      allBtn.classList.toggle('on', !curPiso);
      allBtn.onclick = () => { curPiso = null; renderList(); renderPisos(); animGroups(); };
    }
    // El edificio se pinta de arriba (7mo) a abajo (1er–2do).
    let html = '';
    PISOS_EDIF.forEach(f => {
      html += '<button type="button" class="piso' + (curPiso === f.id ? ' on' : '') + '" data-piso="' + f.id + '">' +
        '<span class="piso-num">' + esc(uiLang === 'en' ? f.piso_en : f.piso) + '</span>' +
        '<span class="piso-name">' + esc(uiLang === 'en' ? f.name_en : f.name) + '</span>' +
        '<span class="piso-n">' + pisoPeople(f).length + '</span></button>';
    });
    html += '<div class="piso-suelo">' + esc(tx('Embajada de Colombia', 'Embassy of Colombia')) + '</div>';
    bld.innerHTML = html;
    bld.querySelectorAll('.piso').forEach(b => b.addEventListener('click', () => {
      const id = b.getAttribute('data-piso');
      curPiso = (curPiso === id) ? null : id;
      renderList();
      renderPisos();
      animGroups();
    }));
    sec.hidden = false;
  }

  // ---------- Botón de idioma global: aplicar y alternar ----------
  applyMainLang();
  const btnLangMain = $('#btnLangMain');
  if (btnLangMain) btnLangMain.addEventListener('click', () => {
    uiLang = uiLang === 'es' ? 'en' : 'es';
    try { localStorage.setItem('todo_lang', uiLang); } catch (e) {}
    applyMainLang();
    renderAlianzas();
    paintColMin();
    if (!$('#orgSenateWrap').hidden) paintSenate();
    if (!$('#orgHouseWrap').hidden) paintHouse();
    const pc2 = $('#perfilesCount');
    if (pc2) pc2.textContent = tx('Base de datos de perfiles · ', 'Profile database · ') + PEOPLE.filter(p => p.visible).length + tx(' personas', ' people');
    renderCats();
    paintEventosBtn();
    if (curCat && !$('#listview').hidden) { const keepQ = $('#q').value; openCat(curCat, true); $('#q').value = keepQ; renderList(); }
    if ($('#qg') && $('#qg').value.trim().length >= 2) renderGlobal();
    if (cur && !$('#modal').hidden) { curLang = uiLang; paintProfile(); }
    // Los iframes de Organigrama e Informes leen 'todo_lang' al cargar:
    // se recargan para que tomen el idioma nuevo.
    ['frameOrganigrama', 'frameInformes'].forEach(id => {
      const f = document.getElementById(id);
      if (f) f.src = f.src;
    });
  });

  // ---------- Puerta privada: Eventos y Publicaciones (23 nov 2026, orden de Juan) ----------
  // Los tiles y paneles de Eventos y Publicaciones solo se ven tras entrar
  // con contraseña. El desbloqueo se recuerda por dispositivo en
  // localStorage (clave todo_privado_v1). Se guarda SOLO el hash SHA-256
  // de la contraseña, nunca la contraseña en claro. La comparación usa
  // crypto.subtle (el sitio va por HTTPS). El botón de inicio de sesión
  // (#btnPriv, en el encabezado) abre el diálogo; una vez dentro, el
  // mismo botón cierra la sesión privada de este dispositivo.
  const PRIV_HASH = 'a918e749c5f5b8f8efab36730d90fc347ea1dd23f4ce4c8c7b5bca599b01589b';
  const PRIV_KEY = 'todo_privado_v1';
  const PRIV_PANELS = ['eventos', 'publicaciones', 'proyectos'];
  function privUnlocked() {
    try { return localStorage.getItem(PRIV_KEY) === '1'; } catch (e) { return false; }
  }
  async function sha256Hex(text) {
    const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text));
    return Array.from(new Uint8Array(buf)).map(b => b.toString(16).padStart(2, '0')).join('');
  }
  function applyPrivLock() {
    const on = privUnlocked();
    ['tileEventos', 'tilePublicaciones'].forEach(id => {
      const t = document.getElementById(id);
      if (t) t.classList.toggle('priv-hidden', !on);
    });
    if (!on) {
      // Cerrar los paneles privados si estaban abiertos.
      PRIV_PANELS.forEach(k => {
        const v = document.getElementById(PANEL_VIEWS[k]);
        if (v) v.hidden = true;
        const t = document.getElementById(PANEL_TILES[k]);
        if (t) t.classList.remove('on');
      });
      syncFabs();
    }
    const b = document.getElementById('btnPriv');
    if (b) {
      b.classList.toggle('on', on);
      b.title = on ? 'Cerrar sesión privada' : 'Iniciar sesión';
      b.setAttribute('aria-label', on ? 'Cerrar sesión privada' : 'Iniciar sesión');
    }
  }
  function openPrivModal() {
    const m = document.getElementById('privModal');
    const msg = document.getElementById('privMsg');
    if (!m) return;
    if (msg) { msg.hidden = true; msg.textContent = ''; }
    m.hidden = false;
    setTimeout(() => { try { document.getElementById('privPass').focus(); } catch (e) {} }, 60);
  }
  function closePrivModal() {
    const m = document.getElementById('privModal');
    if (m) m.hidden = true;
    const inp = document.getElementById('privPass');
    if (inp) inp.value = '';
  }
  async function tryPrivLogin() {
    const inp = document.getElementById('privPass');
    const msg = document.getElementById('privMsg');
    const btn = document.getElementById('privBtn');
    const val = inp ? inp.value : '';
    if (!val) {
      if (msg) { msg.hidden = false; msg.textContent = 'Escribe la contraseña.'; }
      return;
    }
    if (!window.crypto || !crypto.subtle || !window.TextEncoder) {
      if (msg) { msg.hidden = false; msg.textContent = 'Este navegador no permite verificar la contraseña aquí.'; }
      return;
    }
    if (btn) btn.disabled = true;
    try {
      const h = await sha256Hex(val);
      if (h === PRIV_HASH) {
        try { localStorage.setItem(PRIV_KEY, '1'); } catch (e) {}
        closePrivModal();
        applyPrivLock();
      } else {
        if (msg) { msg.hidden = false; msg.textContent = 'Contraseña incorrecta.'; }
        if (inp) inp.select();
      }
    } catch (e) {
      if (msg) { msg.hidden = false; msg.textContent = 'No se pudo verificar la contraseña. Inténtalo de nuevo.'; }
    }
    if (btn) btn.disabled = false;
  }
  (function wirePriv() {
    const b = document.getElementById('btnPriv');
    if (b) b.addEventListener('click', () => {
      if (privUnlocked()) {
        try { localStorage.removeItem(PRIV_KEY); } catch (e) {}
        applyPrivLock();
      } else openPrivModal();
    });
    const x = document.getElementById('privX');
    if (x) x.addEventListener('click', closePrivModal);
    const go = document.getElementById('privBtn');
    if (go) go.addEventListener('click', tryPrivLogin);
    const inp = document.getElementById('privPass');
    if (inp) inp.addEventListener('keydown', e => { if (e.key === 'Enter') tryPrivLogin(); });
    applyPrivLock();
  })();
  // Armar los iframes al cargar (aunque el panel esté oculto) para que el
  // contenido esté listo al desplegar; la altura se mide al abrir.
  ['frameEventos', 'framePublicaciones', 'frameProyectos', 'frameOrganigrama', 'frameInformes'].forEach(id => {
    const fr = document.getElementById(id);
    if (fr) setupPanelFrame(fr);
  });
  window.addEventListener('resize', () => {
    const open = ['eventos', 'publicaciones', 'proyectos', 'organigrama', 'informes'].find(k => !document.getElementById(PANEL_VIEWS[k]).hidden);
    if (open) {
      const fr = document.getElementById(PANEL_VIEWS[open]).querySelector('iframe');
      if (fr) sizeFrame(fr);
    }
  });
  syncFabs();

  // Enlace profundo desde el buscador del menú principal (inicio.html):
  // repositorio.html?cat=<id> abre esa categoría directamente.
  (function deepLink() {
    try {
      const cat = new URLSearchParams(location.search).get('cat');
      if (!cat || !CATS.some(c => c.id === cat)) return;
      if (cat === 'legislativo' && inCat('legislativo').length === 0) { location.href = 'congreso.html'; return; }
      openCat(cat);
    } catch (e) {}
  })();

  // Enlaces desde la página de Eventos (eventos.html): ?crear=1 abre el
  // formulario de un evento nuevo; ?evento=<id> abre ese evento guardado.
  (function deepLinkEventos() {
    try {
      const q = new URLSearchParams(location.search);
      const crear = q.get('crear') === '1';
      const eid = q.get('evento');
      if (!crear && !eid) return;
      // Puerta privada (23 nov 2026): el editor de eventos exige entrar
      // con contraseña; si no, se pide la contraseña y no se abre nada.
      if (!privUnlocked()) { history.replaceState(null, '', location.pathname); openPrivModal(); return; }
      if (crear) { if (curEvent) openEventoNuevo(); else openEvModal(); }
      else if (eid) { const ev = events.find(x => x.id === eid); if (ev) abrirEvento(ev); }
      history.replaceState(null, '', location.pathname);
    } catch (e) {}
  })();
})();
