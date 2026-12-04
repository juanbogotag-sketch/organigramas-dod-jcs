// ---------- ORION: Estrategia Multinacional Orión (1 dic 2026, orden de Juan) ----------
// orion.html muestra la información de la Estrategia Multinacional Orión,
// filtrada y reescrita a partir de los dos comunicados de la Armada de
// Colombia que envió Juan Pablo: «Estrategia Multinacional Orión luchará
// contra el crimen transnacional los 365 días del año» (27 de noviembre de
// 2024, resultados de Orión XIV y centros permanentes) y «ORIÓN XV: Una
// lucha que trasciende fronteras, una estrategia multinacional que
// evoluciona» (2 de julio de 2025, resultados del primer semestre de
// 2025). Es la página que abre el botón ORION del panel Alianzas, al estilo
// de Shield of the Americas, Zeus y GCO. El idioma es el global
// (localStorage todo_lang), con su propio switch en la franja superior
// (igual que mapa-a3c.html, zeus.html y gco.html). ORION reúne 67 países
// de cinco continentes, por eso no lleva mapa por país (el SVG disponible
// solo cubre Latinoamérica y el Caribe): el alcance se muestra con cifras.
(function () {
  var TXT = {
    titulo: { es: 'Estrategia Multinacional Orión (ORION)', en: 'Multinational Orion Strategy (ORION)' },
    subt: {
      es: 'La estrategia de cooperación internacional más importante en la lucha mundial contra el narcotráfico, liderada por la Armada de Colombia',
      en: 'The most important international cooperation strategy in the global fight against drug trafficking, led by the Colombian Navy'
    },
    intro: {
      es: 'La Estrategia Multinacional Orión es una iniciativa global liderada por la Armada de Colombia que articula a 67 países, 132 instituciones y 10 organizaciones multilaterales en cinco continentes para combatir el narcotráfico y sus delitos convergentes. Desde 2018 y tras 14 ediciones, desde 2025 opera de forma permanente y sus centros estratégicos funcionan 24 horas al día, 365 días del año. En sus 14 ediciones se han incautado más de 5.700 toneladas de alcaloides, con una afectación a las finanzas de las estructuras criminales superior a los 65,2 billones de dólares. En Colombia participan el Ejército Nacional, la Fuerza Aeroespacial Colombiana, la Policía Nacional, la Fiscalía General de la Nación, la Dirección de Impuestos y Aduanas Nacionales (DIAN) y la Unidad de Información y Análisis Financiero (UIAF).',
      en: 'The Multinational Orion Strategy is a global initiative led by the Colombian Navy that brings together 67 countries, 132 institutions and 10 multilateral organizations across five continents to combat drug trafficking and its convergent crimes. Since 2018 and after 14 editions, it has operated permanently since 2025 and its strategic centers work 24 hours a day, 365 days a year. In its 14 editions, more than 5,700 tons of alkaloids have been seized, with an impact on criminal structures\u2019 finances of more than $65.2 trillion. In Colombia, the National Army, the Colombian Aerospace Force, the National Police, the Attorney General\u2019s Office, the National Tax and Customs Directorate (DIAN) and the Financial Information and Analysis Unit (UIAF) take part.'
    },
    alcT: { es: 'Alcance', en: 'Scope' },
    alc: [
      { n: '67', t: { es: 'Países', en: 'Countries' } },
      { n: '132', t: { es: 'Instituciones', en: 'Institutions' } },
      { n: '10', t: { es: 'Organizaciones multilaterales', en: 'Multilateral organizations' } },
      { n: '5', t: { es: 'Continentes', en: 'Continents' } }
    ],
    edT: { es: 'Ediciones', en: 'Editions' },
    ed: [
      {
        nombre: 'Orión XIV',
        fecha: { es: '45 días de operaciones · noviembre de 2024', en: '45 days of operations · November 2024' },
        texto: {
          es: 'Durante 45 días ininterrumpidos, la campaña articuló a 10 organizaciones internacionales y 127 instituciones de 62 países. Se intervinieron 1.408 toneladas de estupefacientes: 225 toneladas de cocaína (564 millones de dosis), más de 128 toneladas de marihuana, 1.044 toneladas interrumpidas en áreas de cultivo entre Brasil y Paraguay, 4,9 toneladas de hachís y 198 kilogramos de metanfetaminas, con una afectación de más de 8,4 billones de dólares a las finanzas criminales. Se incautaron 609 toneladas de insumos sólidos y 421 mil galones de insumos líquidos, se destruyeron 475 infraestructuras ilegales y se interceptaron 66 embarcaciones, seis semisumergibles, 113 vehículos y tres aeronaves; 434 personas fueron capturadas. En aguas internacionales del Pacífico se incautó un semisumergible con 5 toneladas de cocaína con destino a Australia.',
          en: 'Over 45 uninterrupted days, the campaign brought together 10 international organizations and 127 institutions from 62 countries. A total of 1,408 tons of narcotics were seized: 225 tons of cocaine (564 million doses), more than 128 tons of marijuana, 1,044 tons disrupted in crop areas between Brazil and Paraguay, 4.9 tons of hashish and 198 kilograms of methamphetamine, with an impact of more than $8.4 trillion on criminal finances. A total of 609 tons of solid precursors and 421 thousand gallons of liquid precursors were seized, 475 illegal infrastructures were destroyed, and 66 vessels, six semi-submersibles, 113 vehicles and three aircraft were intercepted; 434 people were captured. In international waters of the Pacific, a semi-submersible carrying 5 tons of cocaine bound for Australia was seized.'
        }
      },
      {
        nombre: 'Orión XV',
        fecha: { es: 'Primer semestre de 2025 · 2 de julio de 2025', en: 'First half of 2025 · July 2, 2025' },
        texto: {
          es: 'En el primer semestre de 2025 se incautaron 2.326 toneladas de estupefacientes, entre ellas más de 327 toneladas de cocaína (818 millones de dosis), 210 toneladas de marihuana, 12 toneladas de hachís y 118 kilogramos de metanfetaminas, además de 1.770 toneladas de marihuana interrumpidas en cultivos de Brasil y Paraguay. La afectación a las finanzas criminales fue de 12,4 billones de dólares. Se destruyeron 455 infraestructuras, se incautaron 10,2 toneladas de hoja de coca y 3,2 toneladas de pasta base de coca, más de 1.400 toneladas de insumos sólidos y alrededor de un millón de galones de insumos líquidos; 1.120 personas fueron capturadas. Se incautó el primer semisumergible no tripulado en Colombia y se detectaron diez semisumergibles con tecnología para evadir el radar y movilizarse con autonomía parcial.',
          en: 'In the first half of 2025, 2,326 tons of narcotics were seized, including more than 327 tons of cocaine (818 million doses), 210 tons of marijuana, 12 tons of hashish and 118 kilograms of methamphetamine, plus 1,770 tons of marijuana disrupted in crops in Brazil and Paraguay. The impact on criminal finances was $12.4 trillion. A total of 455 infrastructures were destroyed; 10.2 tons of coca leaf and 3.2 tons of coca paste base were seized, along with more than 1,400 tons of solid precursors and around one million gallons of liquid precursors; 1,120 people were captured. The first unmanned semi-submersible in Colombia was seized, and ten semi-submersibles fitted with technology to evade radar and move with partial autonomy were detected.'
        }
      }
    ],
    cenT: { es: 'Centros permanentes', en: 'Permanent centers' },
    cenS: {
      es: 'Activos 24 horas al día, 365 días del año',
      en: 'Active 24 hours a day, 365 days a year'
    },
    cen: [
      {
        nombre: { es: 'Centro de Fusión de Inteligencia', en: 'Intelligence Fusion Center' },
        texto: {
          es: 'Integra la información de inteligencia de los países aliados para orientar las operaciones contra el narcotráfico y sus delitos conexos.',
          en: 'Integrates intelligence from allied countries to guide operations against drug trafficking and its related crimes.'
        }
      },
      {
        nombre: { es: 'Centro de Coordinación Operacional Internacional (CCOPI)', en: 'International Operational Coordination Center (CCOPI)' },
        texto: {
          es: 'Coordina las operaciones combinadas entre las instituciones y los países participantes de la estrategia.',
          en: 'Coordinates combined operations among the institutions and countries taking part in the strategy.'
        }
      },
      {
        nombre: { es: 'Centro Internacional de Investigación y Análisis contra el Narcotráfico Marítimo (CMCON)', en: 'International Center for Research and Analysis against Maritime Drug Trafficking (CMCON)' },
        texto: {
          es: 'Investiga y analiza el narcotráfico marítimo, sus rutas y sus métodos, para anticipar la amenaza.',
          en: 'Researches and analyzes maritime drug trafficking, its routes and its methods, to anticipate the threat.'
        }
      },
      {
        nombre: { es: 'Red Judicial Internacional Orión (REJIO)', en: 'Orion International Judicial Network (REJIO)' },
        texto: {
          es: 'Integra a las fiscalías de 10 países, con el apoyo de la Oficina de las Naciones Unidas contra la Droga y el Delito (UNODC), para la judicialización de los capturados.',
          en: 'Brings together prosecutors from 10 countries, with the support of the United Nations Office on Drugs and Crime (UNODC), to prosecute those captured.'
        }
      }
    ],
    convT: { es: 'Convergencia criminal', en: 'Criminal convergence' },
    conv: {
      es: 'La convergencia criminal es la interconexión de delitos que comparten rutas logísticas, infraestructura y recursos para traficar drogas y especies protegidas. Un ejemplo contundente se presentó en Tumaco (Nariño), donde la Armada incautó una tonelada de cocaína junto a 208 aletas de tiburón a bordo de una embarcación. La estrategia también permitió salvaguardar la vida de 184 personas víctimas de tráfico ilícito de migrantes en el mar, detectar y destruir 24 estructuras utilizadas para la explotación ilícita de yacimientos mineros en territorio colombiano y incautar 38,1 toneladas de pesca ilegal no declarada no reglamentada (INDNR).',
      en: 'Criminal convergence is the interconnection of crimes that share logistics routes, infrastructure and resources to traffic drugs and protected species. A telling example occurred in Tumaco (Nariño), where the Navy seized one ton of cocaine together with 208 shark fins aboard a vessel. The strategy also helped safeguard the lives of 184 victims of illicit migrant trafficking at sea, detect and destroy 24 structures used for the illicit exploitation of mining deposits in Colombian territory, and seize 38.1 tons of illegal, unreported and unregulated (IUU) fishing.'
    },
    fuente: {
      es: 'Fuente: Armada de Colombia.',
      en: 'Source: Colombian Navy.'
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
    var host = document.getElementById('orionHost');
    if (!host) return;
    var stats = TXT.alc.map(function (a) {
      return '<div class="or-stat"><b>' + esc(a.n) + '</b><span>' + esc(a.t[lang]) + '</span></div>';
    }).join('');
    var eds = TXT.ed.map(function (e) {
      return '<article class="or-item"><h3>' + esc(e.nombre) + '</h3>' +
        '<p class="or-fecha">' + esc(e.fecha[lang]) + '</p>' +
        '<p>' + esc(e.texto[lang]) + '</p></article>';
    }).join('');
    var cens = TXT.cen.map(function (c) {
      return '<article class="or-item"><h3>' + esc(c.nombre[lang]) + '</h3>' +
        '<p>' + esc(c.texto[lang]) + '</p></article>';
    }).join('');
    host.innerHTML =
      '<section class="or-card"><div class="or-head"><h2>' + esc(TXT.titulo[lang]) + '</h2>' +
      '<p class="or-sub">' + esc(TXT.subt[lang]) + '</p></div>' +
      '<p class="or-intro">' + esc(TXT.intro[lang]) + '</p>' +
      '<h3 class="or-sec-t">' + esc(TXT.alcT[lang]) + '</h3>' +
      '<div class="or-stats">' + stats + '</div>' +
      '<h3 class="or-sec-t">' + esc(TXT.edT[lang]) + '</h3>' +
      '<div class="or-grid">' + eds + '</div>' +
      '<h3 class="or-sec-t">' + esc(TXT.cenT[lang]) + '</h3>' +
      '<p class="or-sub">' + esc(TXT.cenS[lang]) + '</p>' +
      '<div class="or-grid">' + cens + '</div>' +
      '<h3 class="or-sec-t">' + esc(TXT.convT[lang]) + '</h3>' +
      '<p class="or-intro">' + esc(TXT.conv[lang]) + '</p>' +
      '<p class="or-fuente">' + esc(TXT.fuente[lang]) + '</p></section>';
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
