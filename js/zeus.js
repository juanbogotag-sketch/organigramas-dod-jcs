// ---------- Zeus: Estrategia Zeus (30 nov 2026, orden de Juan) ----------
// zeus.html muestra la información de la Estrategia Zeus, filtrada y
// reescrita a partir de los dos comunicados de la Fuerza Aeroespacial
// Colombiana que envió Juan Pablo: el planeamiento de Zeus Arcano 2025
// (Bogotá, diciembre de 2024) y la Operación Multinacional Zeus Guyana
// 2026 (20–29 de octubre de 2026). Es la página que abre el botón Zeus
// del panel Alianzas. El idioma es el global (localStorage todo_lang),
// con su propio switch en la franja superior (igual que mapa-a3c.html).
(function () {
  var TXT = {
    titulo: { es: 'Estrategia Zeus', en: 'Zeus Strategy' },
    subt: {
      es: 'Interdicción aérea multinacional contra la delincuencia organizada transnacional',
      en: 'Multinational air interdiction against transnational organized crime'
    },
    intro: {
      es: 'La Estrategia Zeus, liderada por la Fuerza Aeroespacial Colombiana (FAC), coordina operaciones de interdicción aérea contra el tráfico ilícito de estupefacientes y delitos conexos, de manera combinada, conjunta, coordinada e interagencial. Creada en 2019 para coordinar operaciones binacionales de vigilancia, interceptación y seguimiento de blancos aéreos, terrestres y marítimos, su alcance pasó de regional a hemisférico y hoy opera como un modelo multinacional que integra las capacidades de los países aliados para proteger la infraestructura aeronáutica, mantener el control del espacio aéreo común y combatir las economías ilícitas.',
      en: 'The Zeus Strategy, led by the Colombian Aerospace Force (FAC), coordinates air-interdiction operations against illicit drug trafficking and related crimes, in a combined, joint, coordinated and interagency manner. Created in 2019 to coordinate binational surveillance, interception and tracking of air, land and maritime targets, its scope grew from regional to hemispheric and today it operates as a multinational model that integrates allied countries\u2019 capabilities to protect aeronautical infrastructure, maintain control of shared airspace and combat illicit economies.'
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
    fuente: {
      es: 'Fuente: Fuerza Aeroespacial Colombiana (FAC), Oficina de Comunicaciones Estratégicas (OCOES).',
      en: 'Source: Colombian Aerospace Force (FAC), Office of Strategic Communications (OCOES).'
    }
  };
  var lang = 'es';
  try { lang = localStorage.getItem('todo_lang') || localStorage.getItem('informes_lang') || 'es'; } catch (e) {}
  if (lang !== 'en') lang = 'es';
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
      '<p class="ze-fuente">' + esc(TXT.fuente[lang]) + '</p></section>';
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
