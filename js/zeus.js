// ---------- Zeus: Estrategia Zeus (30 nov 2026, orden de Juan) ----------
// zeus.html muestra la información de la Estrategia Zeus, filtrada y
// reescrita a partir de los dos comunicados de la Fuerza Aeroespacial
// Colombiana que envió Juan Pablo: el planeamiento de Zeus Arcano 2025
// (Bogotá, diciembre de 2024) y la Operación Multinacional Zeus Guyana
// 2026 (20–29 de octubre de 2026). Actualizada el 1 dic 2026 con el
// artículo de Diálogo Américas (18 jun 2026): Zeus Caribe I (marzo de
// 2026), los tres pilares, la red de 42 países y 23 agencias y los
// resultados desde 2019. Es la página que abre el botón Zeus del panel
// Alianzas. El idioma es el global (localStorage todo_lang), con su
// propio switch en la franja superior (igual que mapa-a3c.html).
(function () {
  var TXT = {
    titulo: { es: 'Estrategia Zeus', en: 'Zeus Strategy' },
    subt: {
      es: 'Interdicción aérea multinacional contra la delincuencia organizada transnacional',
      en: 'Multinational air interdiction against transnational organized crime'
    },
    intro: {
      es: 'La Estrategia Zeus, liderada por la Fuerza Aeroespacial Colombiana (FAC), coordina operaciones de interdicción aérea contra el tráfico ilícito de estupefacientes y delitos conexos, de manera combinada, conjunta, coordinada e interagencial. Creada en 2019 para coordinar operaciones binacionales de vigilancia, interceptación y seguimiento de blancos aéreos, terrestres y marítimos, su alcance pasó de regional a hemisférico y hoy opera como un modelo multinacional que integra las capacidades de los países aliados para proteger la infraestructura aeronáutica, mantener el control del espacio aéreo común y combatir las economías ilícitas. La estrategia se apoya en tres pilares: cooperación nacional e internacional, capacitación y estandarización operativa, y operaciones aéreas con apoyo a misiones marítimas.',
      en: 'The Zeus Strategy, led by the Colombian Aerospace Force (FAC), coordinates air-interdiction operations against illicit drug trafficking and related crimes, in a combined, joint, coordinated and interagency manner. Created in 2019 to coordinate binational surveillance, interception and tracking of air, land and maritime targets, its scope grew from regional to hemispheric and today it operates as a multinational model that integrates allied countries\u2019 capabilities to protect aeronautical infrastructure, maintain control of shared airspace and combat illicit economies. The strategy rests on three pillars: national and international cooperation, training and operational standardization, and air operations supporting maritime missions.'
    },
    opsT: { es: 'Operaciones', en: 'Operations' },
    ops: [
      {
        nombre: 'Zeus Arcano 2025',
        fecha: { es: 'Planeamiento iniciado en Bogotá · diciembre de 2024', en: 'Planning launched in Bogotá · December 2024' },
        texto: {
          es: 'En Bogotá inició el planeamiento de la operación, con representantes de diversas naciones, agencias internacionales y nacionales y expertos en contrarrestar la delincuencia organizada transnacional. Su objetivo: operaciones de interdicción aérea contra el tráfico ilícito de estupefacientes y delitos conexos.',
          en: 'Planning for the operation began in Bogotá, with representatives from several nations, international and national agencies, and experts in countering transnational organized crime. Its objective: air-interdiction operations against illicit drug trafficking and related crimes.'
        },
        cita: {
          es: '«Es así como se integran las capacidades que tienen los participantes para evitar el uso ilícito de la infraestructura crítica aeronáutica, mantener el control del espacio aéreo común entre las naciones y combatir las economías ilícitas».',
          en: '\u201CThis is how the participants\u2019 capabilities are integrated to prevent the illicit use of critical aeronautical infrastructure, maintain control of the airspace shared by the nations and combat illicit economies.\u201D'
        },
        autor: {
          es: 'Brigadier General Juan Jaime Martínez Ossa, Comandante de Operaciones Aéreas y Espaciales',
          en: 'Brigadier General Juan Jaime Martínez Ossa, Commander of Air and Space Operations'
        }
      },
      {
        nombre: 'Zeus Caribe I',
        fecha: { es: 'Marzo de 2026 · Cuenca del Caribe', en: 'March 2026 · Caribbean Basin' },
        texto: {
          es: 'Operación en la cuenca del Caribe que integró capacidades aéreas, marítimas y de inteligencia para interceptar tráficos ilícitos, golpear la logística de las redes criminales y fortalecer la seguridad regional. Fue la primera vez que Colombia integró directamente sus centros de comando y control de defensa aérea con sus contrapartes en República Dominicana y otros países del Caribe para ejecutar operaciones multinacionales de interdicción antidrogas a gran escala. A finales de marzo se interceptaron dos embarcaciones tipo go-fast con 851 kilogramos de clorhidrato de cocaína, valorados en 28 millones de dólares, y se capturó a sus siete tripulantes, en aguas cercanas a la República Dominicana. Además de Guyana, Guayana Francesa, Surinam y Trinidad y Tobago, la operación contó con el apoyo de 12 agencias de inteligencia del continente americano; la FAC capacitó controladores de armas y oficiales de vigilancia para que República Dominicana realice operaciones autónomas de interdicción, marítima y aérea.',
          en: 'Operation in the Caribbean Basin that integrated air, maritime and intelligence capabilities to intercept illicit trafficking, strike the logistics of criminal networks and strengthen regional security. It was the first time Colombia directly integrated its air defense command and control centers with its counterparts in the Dominican Republic and other Caribbean countries to execute large-scale multinational anti-drug interdiction operations. In late March, two go-fast boats carrying 851 kilograms of cocaine hydrochloride, valued at $28 million, were intercepted and their seven crew members captured, in waters near the Dominican Republic. In addition to Guyana, French Guiana, Suriname and Trinidad and Tobago, the operation had the support of 12 intelligence agencies of the American continent; the FAC trained weapons controllers and surveillance officers so the Dominican Republic can conduct autonomous interdiction operations, maritime and air.'
        },
        cita: {
          es: '«De la misma manera, la FAC ha realizado capacitaciones a controladores de armas, oficiales de vigilancia, lo cual ha permitido que la República Dominicana realice operaciones autónomas de interdicción, tanto marítima como aérea, logrando muy buenos resultados en la región».',
          en: '\u201CIn the same way, the FAC has trained weapons controllers and surveillance officers, which has enabled the Dominican Republic to conduct autonomous interdiction operations, both maritime and air, achieving very good results in the region.\u201D'
        },
        autor: {
          es: 'Teniente Coronel Luis Carlos Segura, Subdirector de Operaciones de Defensa Aérea y Antimisil de la FAC',
          en: 'Lieutenant Colonel Luis Carlos Segura, Deputy Director of Air and Missile Defense Operations, FAC'
        }
      },
      {
        nombre: 'Zeus Guyana 2026',
        fecha: { es: '20–29 de octubre de 2026 · Guyana, país anfitrión', en: 'October 20–29, 2026 · Guyana, host country' },
        texto: {
          es: 'Operación multinacional con Colombia, Estados Unidos, República Dominicana, Guyana, Barbados y Surinam, además de agencias especializadas de seguridad y defensa. Como resultado se interceptó una lancha rápida tipo Go Fast, se incautaron 555 kilogramos de clorhidrato de cocaína y se capturó a tres personas. El balance operacional incluyó 20 misiones aéreas, más de 58 horas de vuelo, 25 pistas verificadas y una identificación visual de la embarcación interceptada; la carga representó una afectación estimada de 18.648.000 dólares a las finanzas de las organizaciones criminales. Los días 26 y 27 de octubre se realizó en Base Camp Ayanganna un seminario con 16 participantes de la Fuerza de Defensa de Guyana (GDF), la Agencia Nacional de Inteligencia y Seguridad (NISA) y la Unidad Antinarcóticos de Aduanas (CANU), sobre análisis de blancos aéreos, intercambio de información y coordinación de operaciones aéreas y marítimas.',
          en: 'Multinational operation with Colombia, the United States, the Dominican Republic, Guyana, Barbados and Suriname, plus specialized security and defense agencies. As a result, a Go Fast speedboat was intercepted, 555 kilograms of cocaine hydrochloride were seized and three people were captured. The operational results included 20 air missions, more than 58 flight hours, 25 verified airstrips and one visual identification of the intercepted vessel; the cargo represented an estimated impact of $18,648,000 on the criminal organizations\u2019 finances. On October 26 and 27, a seminar was held at Base Camp Ayanganna with 16 participants from the Guyana Defence Force (GDF), the National Intelligence and Security Agency (NISA) and the Customs Anti-Narcotic Unit (CANU), on air-target analysis, information exchange and coordination of air and maritime operations.'
        },
        cita: null,
        autor: null
      }
    ],
    alcanceT: { es: 'Alcance y resultados', en: 'Scope and results' },
    alcance: [
      { n: '42', l: { es: 'países en la red', en: 'countries in the network' } },
      { n: '23', l: { es: 'agencias', en: 'agencies' } },
      { n: 'USD 9.764 M', l: { es: 'negados al crimen organizado desde 2019', en: 'denied to organized crime since 2019' } }
    ],
    alcanceNota: {
      es: 'Desde 2019, los resultados de la estrategia incluyen incautaciones de bienes vinculados al narcotráfico, neutralización de aeronaves y embarcaciones empleadas por organizaciones criminales, inutilización de pistas no autorizadas e inmovilizaciones administrativas de aeronaves.',
      en: 'Since 2019, the strategy\u2019s results include seizures of drug-linked assets, neutralization of aircraft and vessels used by criminal organizations, disabling of unauthorized airstrips and administrative immobilizations of aircraft.'
    },
    mapaT: { es: 'Países miembros', en: 'Member countries' },
    mapaS: {
      es: 'Los 6 países participantes de la Operación Multinacional Zeus Guyana 2026',
      en: 'The 6 countries taking part in the Multinational Operation Zeus Guyana 2026'
    },
    mapaLegM: { es: 'País miembro', en: 'Member country' },
    mapaLegO: { es: 'Otros países', en: 'Other countries' },
    fuente: {
      es: 'Fuentes: Fuerza Aeroespacial Colombiana (FAC), Oficina de Comunicaciones Estratégicas (OCOES); Diálogo Américas, «Un cerco multinacional en el Caribe: así opera la Estrategia Zeus», 18 de junio de 2026.',
      en: 'Sources: Colombian Aerospace Force (FAC), Office of Strategic Communications (OCOES); Diálogo Américas, \u201CA Multinational Siege in the Caribbean: How the Zeus Strategy Works,\u201D June 18, 2026.'
    }
  };
  var lang = 'es';
  try { lang = localStorage.getItem('todo_lang') || localStorage.getItem('informes_lang') || 'es'; } catch (e) {}
  if (lang !== 'en') lang = 'es';
  // Países miembros de Zeus: los 6 de la Operación Multinacional Zeus
  // Guyana 2026, en el orden del comunicado de la FAC. (Zeus Arcano 2025
  // reunió representantes de diversas naciones sin enumerarlas, por eso el
  // mapa recoge los de Guyana 2026.)
  var ZEUS_PAISES = [
    { id: 'col', es: 'Colombia', en: 'Colombia' },
    { id: 'usa', es: 'Estados Unidos', en: 'United States' },
    { id: 'dom', es: 'República Dominicana', en: 'Dominican Republic' },
    { id: 'guy', es: 'Guyana', en: 'Guyana' },
    { id: 'brb', es: 'Barbados', en: 'Barbados' },
    { id: 'sur', es: 'Surinam', en: 'Suriname' }
  ];
  // El mapa es el mismo SVG de Latinoamérica y el Caribe del mapa de la
  // A3C (js/mapa_a3c.js): se recolorea por pertenencia a Zeus (todo a gris
  // y los 5 miembros con forma vuelven a naranja). Barbados no tiene forma
  // en ese mapa (isla demasiado pequeña para la escala): se le pone un
  // punto naranja en su posición proyectada (13.19 N, 59.54 O), igual que
  // los puntos de Bahamas, Jamaica y Trinidad y Tobago en el mapa de la A3C
  // (fórmula del mapa: x = (lon + 125) * 10, y = (33 - lat) * 10,
  // verificada contra los tres puntos de la A3C).
  function zeusSvg() {
    var svg = window.MAPA_A3C_SVG || '';
    if (!svg) return '';
    svg = svg.split('class="a3cmap-m"').join('class="a3cmap-c"');
    svg = svg.split('class="a3cmap-dot"').join('class="a3cmap-c"');
    ['col', 'usa', 'dom', 'guy', 'sur'].forEach(function (id) {
      svg = svg.split('class="a3cmap-c" data-c="' + id + '"').join('class="a3cmap-m" data-c="' + id + '"');
    });
    svg = svg.replace('</svg>', '<circle class="a3cmap-dot" data-c="brb" cx="654.6" cy="198.1" r="7"/></svg>');
    return svg;
  }
  function zeusMapHTML() {
    var chips = ZEUS_PAISES.map(function (p) {
      return '<span class="a3cmap-chip" data-c="' + p.id + '">' + esc(p[lang]) + '</span>';
    }).join('');
    return '<section class="a3cmap" aria-label="' + esc(TXT.mapaT[lang]) + '">' +
      '<div class="a3cmap-head"><div><h3>' + esc(TXT.mapaT[lang]) + '</h3>' +
      '<p>' + esc(TXT.mapaS[lang]) + '</p></div>' +
      '<span class="a3cmap-count">' + ZEUS_PAISES.length + '</span></div>' +
      '<div class="a3cmap-body"><div class="a3cmap-map">' + zeusSvg() +
      '<div class="a3cmap-leg"><span><i class="sw m"></i>' + esc(TXT.mapaLegM[lang]) + '</span>' +
      '<span><i class="sw o"></i>' + esc(TXT.mapaLegO[lang]) + '</span></div></div>' +
      '<div class="a3cmap-chips">' + chips + '</div></div></section>';
  }
  function bindZeusMap(host) {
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
  function zeAlcanceHTML() {
    var stats = TXT.alcance.map(function (s) {
      return '<div class="ze-stat"><b>' + esc(s.n) + '</b><span>' + esc(s.l[lang]) + '</span></div>';
    }).join('');
    return '<h3 class="ze-ops-t">' + esc(TXT.alcanceT[lang]) + '</h3>' +
      '<div class="ze-stats">' + stats + '</div>' +
      '<p class="ze-alc-n">' + esc(TXT.alcanceNota[lang]) + '</p>';
  }
  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }
  function render() {
    var host = document.getElementById('zeusHost');
    if (!host) return;
    var ops = TXT.ops.map(function (op) {
      var cita = op.cita ? '<blockquote class="ze-cita">' + esc(op.cita[lang]) + '<cite>' + esc(op.autor[lang]) + '</cite></blockquote>' : '';
      return '<article class="ze-op"><h3>' + esc(op.nombre) + '</h3>' +
        '<p class="ze-fecha">' + esc(op.fecha[lang]) + '</p>' +
        '<p>' + esc(op.texto[lang]) + '</p>' + cita + '</article>';
    }).join('');
    host.innerHTML =
      '<section class="ze-card"><div class="ze-head"><h2>' + esc(TXT.titulo[lang]) + '</h2>' +
      '<p class="ze-sub">' + esc(TXT.subt[lang]) + '</p></div>' +
      '<p class="ze-intro">' + esc(TXT.intro[lang]) + '</p>' +
      '<h3 class="ze-ops-t">' + esc(TXT.opsT[lang]) + '</h3>' +
      '<div class="ze-ops">' + ops + '</div>' +
      zeAlcanceHTML() +
      zeusMapHTML() +
      '<p class="ze-fuente">' + esc(TXT.fuente[lang]) + '</p></section>';
    bindZeusMap(host);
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
