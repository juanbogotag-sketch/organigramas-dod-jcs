// ---------- GCO: Grupo Conjunto contra el Crimen Organizado (1 dic 2026, orden de Juan) ----------
// gco.html muestra la información del GCO, a partir de la búsqueda que envió
// Juan Pablo y verificada contra fuentes oficiales: el Informe Internacional
// de Estrategia para el Control de las Drogas (INCSR) 2025 del Departamento
// de Estado de EE. UU., el Ministerio de Seguridad Nacional de Argentina,
// el Ministerio del Interior de España y la Secretaría de Seguridad Pública
// del Estado de Chihuahua (México). Es la página que abre el botón GCO del
// panel Alianzas, al estilo de Shield of the Americas y Zeus. El idioma es
// el global (localStorage todo_lang), con su propio switch en la franja
// superior (igual que mapa-a3c.html y zeus.html).
(function () {
  var TXT = {
    titulo: { es: 'Grupo Conjunto contra el Crimen Organizado (GCO)', en: 'Joint Group against Organized Crime (GCO)' },
    subt: {
      es: 'Alianza internacional de inteligencia y seguridad policial contra el crimen organizado transnacional',
      en: 'International intelligence and police security alliance against transnational organized crime'
    },
    intro: {
      es: 'El Grupo Conjunto contra el Crimen Organizado (GCO) es una alianza internacional de inteligencia y seguridad policial creada para desarticular redes delictivas transnacionales en América. Inaugurado en 2023 con el apoyo de Estados Unidos, a partir de un acuerdo entre Colombia y la Oficina de Asuntos Internacionales de Narcóticos y Aplicación de la Ley (INL) del Departamento de Estado, tiene su sede operativa en Bogotá. Analistas de entre 6 y 11 países recopilan e intercambian información en tiempo real y análisis estratégico para operaciones conjuntas contra el liderazgo de las organizaciones criminales transnacionales y las organizaciones de tráfico de drogas; también recopilan e intercambian inteligencia criminal, lo que permite a los gobiernos arrestar y procesar a fugitivos e impedir que delincuentes ingresen a Estados Unidos.',
      en: 'The Joint Group against Organized Crime (GCO) is an international intelligence and police security alliance created to dismantle transnational criminal networks in the Americas. Launched in 2023 with the support of the United States, under an agreement between Colombia and the Bureau of International Narcotics and Law Enforcement Affairs (INL) of the Department of State, it has its operational headquarters in Bogotá. Analysts from between 6 and 11 countries collect and exchange real-time information and strategic analysis for joint operations against the leadership of transnational criminal organizations and drug trafficking organizations; they also collect and exchange criminal intelligence, enabling governments to arrest and prosecute fugitives and to keep criminals from entering the United States.'
    },
    estT: { es: 'Estructura y miembros', en: 'Structure and members' },
    est: [
      {
        nombre: { es: 'Liderazgo y origen', en: 'Leadership and origins' },
        fecha: { es: 'Impulsado en 2023 · Sede operativa en Bogotá', en: 'Launched in 2023 · Operational headquarters in Bogotá' },
        texto: {
          es: 'El GCO nació de un acuerdo entre Colombia y la Oficina de Asuntos Internacionales de Narcóticos y Aplicación de la Ley (INL) del Departamento de Estado de Estados Unidos, con una sede operativa clave en Bogotá. En su trabajo participan la Policía Nacional de Colombia, representantes de la INL y las policías y organismos de inteligencia de los países integrantes, bajo la coordinación del GCO.',
          en: 'The GCO was created under an agreement between Colombia and the Bureau of International Narcotics and Law Enforcement Affairs (INL) of the United States Department of State, with a key operational headquarters in Bogotá. Its work brings together the National Police of Colombia, INL representatives and the police forces and intelligence agencies of the member countries, under the GCO\u2019s coordination.'
        }
      },
      {
        nombre: { es: 'Países integrantes', en: 'Member countries' },
        fecha: { es: 'De 6 a 11 países · Analistas de inteligencia criminal', en: 'From 6 to 11 countries · Criminal intelligence analysts' },
        texto: {
          es: 'El grupo está conformado por representantes policiales y de seguridad de Estados Unidos, Colombia, Ecuador, Panamá, Perú, Chile y Argentina. Paraguay participa con un oficial de enlace ante el GCO, en coordinación con la Dirección de Investigación Criminal e INTERPOL (DIJIN) de la Policía Nacional de Colombia.',
          en: 'The group brings together police and security representatives from the United States, Colombia, Ecuador, Panama, Peru, Chile and Argentina. Paraguay takes part through a liaison officer to the GCO, in coordination with the Directorate of Criminal Investigation and INTERPOL (DIJIN) of the National Police of Colombia.'
        }
      }
    ],
    funT: { es: 'Funciones principales', en: 'Main functions' },
    fun: [
      {
        nombre: { es: 'Intercambio en tiempo real', en: 'Real-time exchange' },
        texto: {
          es: 'Compartir inteligencia operativa de manera inmediata entre las policías y los organismos de inteligencia participantes, sobre las redes delictivas que operan a través de las fronteras.',
          en: 'Sharing operational intelligence immediately among the participating police forces and intelligence agencies, on the criminal networks operating across borders.'
        }
      },
      {
        nombre: { es: 'Persecución de los líderes', en: 'Targeting the leaders' },
        texto: {
          es: 'Centrarse en los líderes de las organizaciones criminales transnacionales, siguiéndolos a través de las fronteras en lugar de limitarse a los eslabones menores de cada red.',
          en: 'Focusing on the leaders of transnational criminal organizations, following them across borders instead of limiting action to the lower links of each network.'
        }
      },
      {
        nombre: { es: 'Capturas y procesos', en: 'Arrests and prosecutions' },
        texto: {
          es: 'Permitir que los gobiernos arresten y procesen a fugitivos, y evitar que delincuentes ingresen a Estados Unidos.',
          en: 'Enabling governments to arrest and prosecute fugitives, and keeping criminals from entering the United States.'
        }
      }
    ],
    resT: { es: 'Resultados', en: 'Results' },
    res: [
      {
        nombre: { es: 'Captura en Getafe, España', en: 'Arrest in Getafe, Spain' },
        fecha: { es: 'Líder de «Los Shottas» · Notificación roja de INTERPOL', en: 'Leader of \u201CLos Shottas\u201D · INTERPOL Red Notice' },
        texto: {
          es: 'La Policía Nacional de España detuvo en Getafe al líder de la organización «Los Shottas», con una trayectoria delictiva de cerca de 17 años y unas 380 personas bajo su control en el Valle del Cauca. Su localización fue posible gracias a la cooperación internacional en el marco del GCO, con la Dirección de Investigación Criminal e INTERPOL y el grupo GRECO de Buenaventura de la Policía Nacional de Colombia; quedó a disposición de la justicia española para su extradición.',
          en: 'Spain\u2019s National Police arrested in Getafe the leader of the \u201CLos Shottas\u201D organization, with a criminal career of nearly 17 years and about 380 people under his control in Valle del Cauca. Locating him was possible thanks to international cooperation under the GCO, with the Directorate of Criminal Investigation and INTERPOL and the GRECO unit of Buenaventura of the National Police of Colombia; he was placed at the disposal of the Spanish courts for extradition.'
        }
      },
      {
        nombre: { es: 'Red Paraguay–Argentina–Chile', en: 'Paraguay–Argentina–Chile network' },
        fecha: { es: '13 de diciembre de 2025 · Drogas sintéticas', en: 'December 13, 2025 · Synthetic drugs' },
        texto: {
          es: 'Fue detenido el cuarto integrante de una organización dedicada al tráfico de estupefacientes sintéticos desde Paraguay hacia Argentina y Chile, tras el decomiso de 500 ampollas de fentanilo y 4.950 kg de ketamina. La detención, a cargo de la Policía de Investigaciones de Chile (PDI), se logró por la coordinación entre el oficial de enlace de la Gendarmería Nacional Argentina ante el GCO y el personal del grupo.',
          en: 'The fourth member of an organization trafficking synthetic drugs from Paraguay to Argentina and Chile was arrested, after the seizure of 500 ampoules of fentanyl and 4,950 kg of ketamine. The arrest, carried out by Chile\u2019s Investigative Police (PDI), was achieved through coordination between the Argentine National Gendarmerie\u2019s liaison officer to the GCO and the group\u2019s staff.'
        }
      }
    ],
    mapaT: { es: 'Países miembros', en: 'Member countries' },
    mapaS: {
      es: 'Los 7 países integrantes del Grupo Conjunto contra el Crimen Organizado',
      en: 'The 7 member countries of the Joint Group against Organized Crime'
    },
    mapaLegM: { es: 'País miembro', en: 'Member country' },
    mapaLegO: { es: 'Otros países', en: 'Other countries' },
    fuente: {
      es: 'Fuentes: Departamento de Estado de EE. UU., Informe Internacional de Estrategia para el Control de las Drogas (INCSR) 2025; Ministerio de Seguridad Nacional de Argentina; Ministerio del Interior de España; Secretaría de Seguridad Pública del Estado de Chihuahua (México).',
      en: 'Sources: U.S. Department of State, International Narcotics Control Strategy Report (INCSR) 2025; Ministry of National Security of Argentina; Ministry of the Interior of Spain; Secretariat of Public Security of the State of Chihuahua (Mexico).'
    }
  };
  var lang = 'es';
  try { lang = localStorage.getItem('todo_lang') || localStorage.getItem('informes_lang') || 'es'; } catch (e) {}
  if (lang !== 'en') lang = 'es';
  // Países miembros del GCO: los 7 del INCSR 2025, en orden alfabético en
  // español. Todos tienen forma en el mapa SVG de la A3C (js/mapa_a3c.js).
  var GCO_PAISES = [
    { id: 'arg', es: 'Argentina', en: 'Argentina' },
    { id: 'chl', es: 'Chile', en: 'Chile' },
    { id: 'col', es: 'Colombia', en: 'Colombia' },
    { id: 'ecu', es: 'Ecuador', en: 'Ecuador' },
    { id: 'usa', es: 'Estados Unidos', en: 'United States' },
    { id: 'pan', es: 'Panamá', en: 'Panama' },
    { id: 'per', es: 'Perú', en: 'Peru' }
  ];
  // El mapa es el mismo SVG de Latinoamérica y el Caribe del mapa de la
  // A3C (js/mapa_a3c.js): se recolorea por pertenencia al GCO (todo a gris
  // y los 7 miembros con forma vuelven a naranja), igual que en zeus.js.
  function gcoSvg() {
    var svg = window.MAPA_A3C_SVG || '';
    if (!svg) return '';
    svg = svg.split('class="a3cmap-m"').join('class="a3cmap-c"');
    svg = svg.split('class="a3cmap-dot"').join('class="a3cmap-c"');
    ['arg', 'chl', 'col', 'ecu', 'usa', 'pan', 'per'].forEach(function (id) {
      svg = svg.split('class="a3cmap-c" data-c="' + id + '"').join('class="a3cmap-m" data-c="' + id + '"');
    });
    return svg;
  }
  function gcoMapHTML() {
    var chips = GCO_PAISES.map(function (p) {
      return '<span class="a3cmap-chip" data-c="' + p.id + '">' + esc(p[lang]) + '</span>';
    }).join('');
    return '<section class="a3cmap" aria-label="' + esc(TXT.mapaT[lang]) + '">' +
      '<div class="a3cmap-head"><div><h3>' + esc(TXT.mapaT[lang]) + '</h3>' +
      '<p>' + esc(TXT.mapaS[lang]) + '</p></div>' +
      '<span class="a3cmap-count">' + GCO_PAISES.length + '</span></div>' +
      '<div class="a3cmap-body"><div class="a3cmap-map">' + gcoSvg() +
      '<div class="a3cmap-leg"><span><i class="sw m"></i>' + esc(TXT.mapaLegM[lang]) + '</span>' +
      '<span><i class="sw o"></i>' + esc(TXT.mapaLegO[lang]) + '</span></div></div>' +
      '<div class="a3cmap-chips">' + chips + '</div></div></section>';
  }
  function bindGcoMap(host) {
    var map = host.querySelector('.a3cmap-map');
    if (!map) return;
    host.querySelectorAll('.a3cmap-chip').forEach(function (ch) {
      var id = ch.getAttribute('data-c');
      if (!id) return;
      var shapes = Array.from(map.querySelectorAll('[data-c="' + id + '"]'));
      var on = function () { ch.classList.add('hl'); shapes.forEach(function (s) { s.classList.add('hl'); }); };
      var off = function () { ch.classList.remove('hl'); shapes.forEach(function (s) { s.classList.remove('hl'); }); };
      ch.addEventListener('mouseenter', on);
      ch.addEventListener('mouseleave', off);
      shapes.forEach(function (s) {
        s.addEventListener('mouseenter', on);
        s.addEventListener('mouseleave', off);
      });
    });
  }
  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }
  function card(item, withFecha) {
    var fecha = withFecha && item.fecha ? '<p class="gc-fecha">' + esc(item.fecha[lang]) + '</p>' : '';
    return '<article class="gc-item"><h3>' + esc(item.nombre[lang]) + '</h3>' + fecha +
      '<p>' + esc(item.texto[lang]) + '</p></article>';
  }
  function render() {
    var host = document.getElementById('gcoHost');
    if (!host) return;
    host.innerHTML =
      '<section class="gc-card"><div class="gc-head"><h2>' + esc(TXT.titulo[lang]) + '</h2>' +
      '<p class="gc-sub">' + esc(TXT.subt[lang]) + '</p></div>' +
      '<p class="gc-intro">' + esc(TXT.intro[lang]) + '</p>' +
      '<h3 class="gc-sec-t">' + esc(TXT.estT[lang]) + '</h3>' +
      '<div class="gc-grid">' + TXT.est.map(function (e) { return card(e, true); }).join('') + '</div>' +
      gcoMapHTML() +
      '<h3 class="gc-sec-t">' + esc(TXT.funT[lang]) + '</h3>' +
      '<div class="gc-grid trio">' + TXT.fun.map(function (f) { return card(f, false); }).join('') + '</div>' +
      '<h3 class="gc-sec-t">' + esc(TXT.resT[lang]) + '</h3>' +
      '<div class="gc-grid">' + TXT.res.map(function (r) { return card(r, true); }).join('') + '</div>' +
      '<p class="gc-fuente">' + esc(TXT.fuente[lang]) + '</p></section>';
    bindGcoMap(host);
    document.title = TXT.titulo[lang] + ' · Alianzas de Colombia';
    var btn = document.getElementById('btnLang');
    if (btn) { btn.classList.toggle('en', lang === 'en'); btn.setAttribute('aria-checked', lang === 'en' ? 'true' : 'false'); }
  }
  var btnLang = document.getElementById('btnLang');
  if (btnLang) btnLang.addEventListener('click', function () {
    lang = lang === 'es' ? 'en' : 'es';
    try { localStorage.setItem('todo_lang', lang); localStorage.setItem('informes_lang', lang); } catch (e) {}
    render();
  });
  render();
})();
