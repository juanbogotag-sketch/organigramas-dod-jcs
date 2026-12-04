// ============================================================================
// js/mapa-mundial.js — Mapa mundial de embajadas y consulados (4 dic 2026).
// Ensamblado por el coordinador a partir de los módulos verificados de los
// trabajadores (sin cambios): geom-builder.js (geometría world-atlas),
// mapeo-estado-iso.js (estado -> ISO), ficha-builder.js (fichas/chips) y
// wiring.js (puerta de visitante + cableado propio). Licencias y
// atribuciones en la cabecera de cada módulo y en mapa-mundial.html.
// ============================================================================

// ============================================================================
// geom-builder.js — Geometría del mapa mundial (repositorio
// juanbogotag-sketch/organigramas-dod-jcs, página mapa-mundial.html)
//
// TRABAJADOR DE GEOMETRÍA — 4 dic 2026. Este módulo SOLO construye geometría
// (paths SVG de países + marcadores circulares). NO pinta colores por estado
// de representación ni enlaza datos de embajadas/consulados: eso lo hace el
// integrador (mapa-mundial.html) añadiendo clases sobre data-iso.
//
// LICENCIA / ATRIBUCIÓN (poner este comentario también en mapa-mundial.html):
//   Map data: Natural Earth (public domain) via world-atlas 2.0.2
//   (https://github.com/topojson/world-atlas), ISC License,
//   Copyright 2013-2019 Michael Bostock.
//   TopoJSON client: topojson-client 3.1.0, ISC License,
//   Copyright 2019 Mike Bostock (https://github.com/topojson/topojson-client).
//   Ver NOTA-geometria.md para el detalle y las fuentes de verificación.
//
// FUENTES DE DATOS
//   js/world-110m.json — copia byte-idéntica de world-atlas@2
//   countries-110m.json (107.761 bytes; sha256 2516c915…eee8).
//   177 geometrías; 174 con id ISO 3166-1 numérico en string ("170" Colombia,
//   "276" Alemania); 3 sin id (N. Cyprus, Somaliland, Kosovo) que NO se
//   dibujan porque no tienen id con el que enlazarlas a los datos.
//   La Antártida (id "010") se EXCLUYE del mapa por decisión del proyecto.
//   FALTAN como polígono en el atlas y van como marcadores circulares:
//   Aruba (533), Curaçao (531), Santa Sede/Vaticano (336), Singapur (702).
//
// VIEWBOX ELEGIDO: 0 0 1000 500
//   Proyección equirectangular simple: x = (lon + 180) / 360 * 1000,
//   y = (90 - lat) / 180 * 500. Relación 2:1, la natural de un planisferio
//   equirectangular (360° de longitud por 180° de latitud), igual que el
//   viewBox que usa el mapa A3C. El atlas cubre lat -85,61…83,65, así que
//   el mapa ocupa y ≈ 17,7…488,9: llena el viewBox con un pequeño margen
//   arriba y abajo y sin recorte lateral (lon ±180 → x 0…1000 exactos).
//
// POR QUÉ fetch() Y NO <script> PARA EL JSON
//   Un .json NO es JavaScript válido como script: es un literal de objeto
//   suelto, que el parser interpreta como bloque y rompe con SyntaxError
//   (además contaminaría el ámbito global si se le asignara). La vía
//   correcta es fetch('js/world-110m.json').then(r => r.json()), que
//   devuelve el TopoJSON como dato, es cacheable por el navegador y no
//   ejecuta código. El orden de carga en la página es:
//     <script src="js/vendor/topojson-client.min.js"></script>  (window.topojson)
//     <script src="js/geom-builder.js"></script>                (window.WorldMapGeom)
//     <script>WorldMapGeom.renderWorldMap('#mapaHost', 'js/world-110m.json')</script>
//   Sin CDN en ejecución y sin d3: solo topojson-client (local) + este módulo.
//
// CÓMO SE GENERAN LOS PATHS
//   topojson.feature(topology, topology.objects.countries) convierte el
//   TopoJSON a GeoJSON (decodifica los arcos con el transform del archivo).
//   Este módulo traza los anillos Polygon/MultiPolygon a mano (sin d3-geo):
//   cada anillo es "M x y L x y … Z" con coordenadas a 2 decimales.
//   CORTE EN EL ANTIMERIDIANO: si dos vértices consecutivos saltan más de
//   180° de longitud (Fiyi id "242", Rusia id "643"), el segmento que los
//   une cruzaría todo el mapa; en ese punto se cierra el subtrazado con Z
//   y se reabre con M, de modo que cada trozo se dibuja pegado a su borde.
//   Sin este corte aparecería una línea horizontal espuria de lado a lado.
//
// CLASES CSS PROPUESTAS (el integrador las define en el CSS de la página;
// aquí solo se ponen los atributos class / data-iso):
//   svg.mm-svg        — el <svg> completo (width:100%; height:auto).
//   path.mm-c         — un país: <path class="mm-c" data-iso="276" d="…"/>.
//                       data-iso es el id del atlas TAL CUAL (string de 3
//                       dígitos, CON ceros a la izquierda: "004", "008").
//                       No convertir a número: "004" !== "4".
//                       Base sugerida (igual que .a3cmap-c del mapa A3C):
//                         .mm-svg path.mm-c { fill:#d5dde8; stroke:#fff;
//                                              stroke-width:1.2; }
//                       El integrador colorea por representación añadiendo
//                       clases sobre el path, p. ej. .is-embajada,
//                       .is-consulado, o seleccionando [data-iso="..."].
//   circle.mm-dot     — un marcador: <circle class="mm-dot" data-iso="533"
//                       data-name="Aruba" cx="…" cy="…" r="5"><title>…
//                       Base sugerida (igual que .a3cmap-dot del mapa A3C):
//                         .mm-svg circle.mm-dot { fill:#e87722; stroke:#fff;
//                                                 stroke-width:2; }
//                       El r por defecto es 5 (unidades del viewBox), como
//                       los puntos diminutos del mapa A3C; el integrador
//                       puede pasarlo en buildMarkers({ r: … }).
//   .mm-c.hl, .mm-dot.hl — resaltado al pasar el cursor (sugerido:
//                       fill: var(--blue) / #0a1d38, como .a3cmap-*.hl).
//
// USO EN NODE (tests): module.exports = { VIEWBOX, project, … }.
//   En navegador: window.WorldMapGeom con las mismas funciones.
// ============================================================================
(function (root, factory) {
  'use strict';
  var api = factory();
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  } else {
    root.WorldMapGeom = api;
  }
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  // --- Constantes -----------------------------------------------------------
  var VIEWBOX = { minX: 0, minY: 0, width: 1000, height: 500 };
  var ANTARCTICA_ID = '010'; // excluida del mapa por decisión del proyecto
  var DOT_R = 5;             // radio por defecto de los marcadores (viewBox)

  // Países con representación colombiana que NO existen como polígono en
  // world-atlas countries-110m. Coordenadas (lon, lat) reales, verificadas
  // por el coordinador; ids ISO 3166-1 numéricos (string de 3 dígitos).
  // Orden: oeste → este, para que el DOM quede ordenado geográficamente.
  var MISSING_MARKERS = [
    { iso: '533', name: 'Aruba',    lon: -69.97,  lat: 12.52  },
    { iso: '531', name: 'Curaçao',  lon: -68.99,  lat: 12.18  },
    { iso: '336', name: 'Vaticano', lon: 12.453,  lat: 41.902 },
    { iso: '702', name: 'Singapur', lon: 103.82,  lat: 1.35   }
  ];

  // --- Proyección equirectangular ------------------------------------------
  // lon -180…180 → x 0…1000 ; lat 90…-90 → y 0…500.
  function project(lon, lat) {
    return {
      x: (lon + 180) / 360 * VIEWBOX.width,
      y: (90 - lat) / 180 * VIEWBOX.height
    };
  }

  function fmt(n) {
    // 2 decimales: precisión de sobra a 110m y paths mucho más cortos.
    // Evita "-0.00".
    var v = Math.round(n * 100) / 100;
    return (v === 0 ? 0 : v).toFixed(2);
  }

  // --- Trazado de anillos GeoJSON → path SVG --------------------------------
  // ring: [[lon, lat], …] cerrado (primer punto == último).
  // Si |Δlon| > 180 entre dos vértices consecutivos, el segmento cruzaría
  // el antimeridiano: se cierra el subtrazado (Z) y se reabre (M).
  function traceRing(ring) {
    var d = '';
    var open = false;
    var prevLon = null;
    for (var i = 0; i < ring.length; i++) {
      var lon = ring[i][0];
      var lat = ring[i][1];
      var p = project(lon, lat);
      if (!open) {
        d += 'M' + fmt(p.x) + ' ' + fmt(p.y);
        open = true;
      } else if (prevLon !== null && Math.abs(lon - prevLon) > 180) {
        d += 'Z' + 'M' + fmt(p.x) + ' ' + fmt(p.y);
      } else {
        d += 'L' + fmt(p.x) + ' ' + fmt(p.y);
      }
      prevLon = lon;
    }
    if (open) d += 'Z';
    return d;
  }

  // geometry: GeoJSON Polygon o MultiPolygon. Anillos con menos de 3
  // vértices distintos son degenerados y se ignoran.
  function traceGeometry(geometry) {
    if (!geometry) return '';
    var polygons;
    if (geometry.type === 'Polygon') {
      polygons = [geometry.coordinates];
    } else if (geometry.type === 'MultiPolygon') {
      polygons = geometry.coordinates;
    } else {
      return '';
    }
    var d = '';
    for (var i = 0; i < polygons.length; i++) {
      var poly = polygons[i];
      for (var j = 0; j < poly.length; j++) {
        var ring = poly[j];
        if (!ring || ring.length < 4) continue; // anillo cerrado válido: >= 4 puntos
        d += traceRing(ring);
      }
    }
    return d;
  }

  // --- Países ---------------------------------------------------------------
  // topology: el TopoJSON parseado. topojsonLib: window.topojson (o el
  // require('topojson-client') en Node). Devuelve [{ id, name, d }, …]
  // con un elemento por geometría CON id, menos la Antártida.
  // Las 3 geometrías sin id (N. Cyprus, Somaliland, Kosovo) se excluyen:
  // sin id no hay forma de enlazarlas a los datos de embajadas/consulados.
  function buildCountryPaths(topology, topojsonLib) {
    if (!topology || !topology.objects || !topology.objects.countries) {
      throw new Error('geom-builder: topology sin objects.countries');
    }
    if (!topojsonLib || typeof topojsonLib.feature !== 'function') {
      throw new Error('geom-builder: falta topojson-client (topojson.feature)');
    }
    var fc = topojsonLib.feature(topology, topology.objects.countries);
    var out = [];
    for (var i = 0; i < fc.features.length; i++) {
      var f = fc.features[i];
      var id = f.id == null ? null : String(f.id);
      if (id === null || id === ANTARCTICA_ID) continue;
      var d = traceGeometry(f.geometry);
      if (!d) continue; // no se emite ningún path vacío
      out.push({
        id: id,
        name: (f.properties && f.properties.name) || '',
        d: d
      });
    }
    return out;
  }

  // --- Marcadores circulares (países sin polígono) --------------------------
  // options.r: radio en unidades del viewBox (por defecto 5).
  // Devuelve [{ iso, name, lon, lat, cx, cy, r }, …] con cx/cy proyectados.
  function buildMarkers(options) {
    var r = (options && typeof options.r === 'number') ? options.r : DOT_R;
    return MISSING_MARKERS.map(function (m) {
      var p = project(m.lon, m.lat);
      return { iso: m.iso, name: m.name, lon: m.lon, lat: m.lat, cx: p.x, cy: p.y, r: r };
    });
  }

  // --- SVG completo (string) -------------------------------------------------
  // options: { r } (radio de marcadores), { svgClass }.
  // El integrador puede tomar este string tal cual o usar buildCountryPaths
  // + buildMarkers por separado para colorear antes de insertar.
  function buildMapSVG(topology, topojsonLib, options) {
    var countries = buildCountryPaths(topology, topojsonLib);
    var markers = buildMarkers(options);
    var svgClass = (options && options.svgClass) || 'mm-svg';
    var vb = VIEWBOX.minX + ' ' + VIEWBOX.minY + ' ' + VIEWBOX.width + ' ' + VIEWBOX.height;
    var s = '<svg class="' + svgClass + '" viewBox="' + vb + '" role="img" ' +
      'aria-label="Mapa mundial de la representación de Colombia" ' +
      'xmlns="http://www.w3.org/2000/svg">';
    for (var i = 0; i < countries.length; i++) {
      var c = countries[i];
      s += '<path class="mm-c" data-iso="' + escAttr(c.id) + '" d="' + c.d + '">' +
        '<title>' + escAttr(c.name) + '</title></path>';
    }
    for (var j = 0; j < markers.length; j++) {
      var m = markers[j];
      s += '<circle class="mm-dot" data-iso="' + escAttr(m.iso) + '" ' +
        'data-name="' + escAttr(m.name) + '" cx="' + fmt(m.cx) + '" cy="' + fmt(m.cy) +
        '" r="' + m.r + '"><title>' + escAttr(m.name) + '</title></circle>';
    }
    s += '</svg>';
    return s;
  }

  function escAttr(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  // --- Render en navegador ----------------------------------------------------
  // container: selector CSS o elemento DOM. jsonUrl: ruta al TopoJSON
  // (misma carpeta que la página: 'js/world-110m.json'). Usa fetch() — ver
  // el comentario de cabecera: un .json no se puede cargar con <script>.
  // Devuelve una Promise que resuelve con { countries, markers, svg }.
  // Requiere window.topojson (js/vendor/topojson-client.min.js cargado antes).
  function renderWorldMap(container, jsonUrl, options) {
    var el = typeof container === 'string'
      ? document.querySelector(container) : container;
    if (!el) return Promise.reject(new Error('geom-builder: contenedor no encontrado: ' + container));
    var lib = (typeof window !== 'undefined' && window.topojson) || null;
    if (!lib) return Promise.reject(new Error('geom-builder: falta window.topojson; carga js/vendor/topojson-client.min.js antes'));
    return fetch(jsonUrl).then(function (resp) {
      if (!resp.ok) throw new Error('geom-builder: no se pudo cargar ' + jsonUrl + ' (HTTP ' + resp.status + ')');
      return resp.json();
    }).then(function (topology) {
      var svg = buildMapSVG(topology, lib, options);
      el.innerHTML = svg;
      return {
        countries: buildCountryPaths(topology, lib),
        markers: buildMarkers(options),
        svg: svg
      };
    });
  }

  // --- API pública ------------------------------------------------------------
  return {
    VIEWBOX: VIEWBOX,
    ANTARCTICA_ID: ANTARCTICA_ID,
    DOT_R: DOT_R,
    MISSING_MARKERS: MISSING_MARKERS,
    project: project,
    traceRing: traceRing,
    traceGeometry: traceGeometry,
    buildCountryPaths: buildCountryPaths,
    buildMarkers: buildMarkers,
    buildMapSVG: buildMapSVG,
    renderWorldMap: renderWorldMap
  };
});



// mapeo-estado-iso.js — Mapa mundial (repositorio juanbogotag-sketch/organigramas-dod-jcs)
// Mapeo estado (normalizado) -> código ISO 3166-1 numérico (string, como los
// ids del atlas world-atlas: "276" Alemania, "840" EEUU, etc.).
// Fuente de los estados: /tmp/datos_embajadores.js (4-dic-2026; 66 embajadas,
// 122 consulados). Este archivo NO contiene datos de personas, solo el mapeo.
//
// Formato de los valores de ESTADO_ISO:
//   - "276"            -> país con polígono en el atlas world-atlas.
//   - { iso: "533", dot: true } -> país SIN polígono en el atlas pero CON
//     representación: va en el mapa como marcador circular. Son 4:
//     Aruba (533), Curaçao (531), Santa Sede (336) y Singapur (702).
//   - null             -> misión sin territorio (no va en el mapa, va en la
//     fila aparte «Organismos internacionales y misiones»): ONU NUEVA YORK
//     y ONU GINEBRA.
// Las claves son estados NORMALIZADOS (ver normEstado): mayúsculas, sin
// acentos, espacios colapsados. El alias RUSIA -> FEDERACION DE RUSIA se
// resuelve dentro de normEstado, porque en embajadas el estado es
// «FEDERACIÓN DE RUSIA» y en consulados «RUSIA»: son el mismo país.
// Sin ese alias, Rusia aparecería como dos países distintos.
//
// Uso en el navegador: cargar este archivo antes que ficha-builder.js y
// mapa-mundial.js; expone window.ESTADO_ISO, window.normEstado,
// window.clasificar, window.isoDe y window.esDot. En Node: module.exports.
(function (root) {
  'use strict';

  // ---------- Normalización ----------
  // Mayúsculas, sin acentos (NFD + quitar combinantes; la ç de CURAÇAO se
  // descompone en c + cedilla y también se quita), espacios colapsados.
  // Alias: RUSIA -> FEDERACION DE RUSIA (único alias necesario en los datos).
  var ALIAS = { 'RUSIA': 'FEDERACION DE RUSIA' };
  function normEstado(s) {
    var n = String(s == null ? '' : s)
      .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
      .toUpperCase().replace(/\s+/g, ' ').trim();
    return ALIAS[n] || n;
  }

  // ---------- Mapeo estado normalizado -> ISO numérico ----------
  // 70 claves: 68 países/territorios con representación + 2 misiones ONU.
  // ISO 3166-1 numérica estándar; verificada entrada por entrada contra la
  // lista ISO (no inventada). Orden alfabético por clave normalizada.
  var ESTADO_ISO = {
    'ALEMANIA': '276',
    'ARGELIA': '012',
    'ARGENTINA': '032',
    'ARUBA': { iso: '533', dot: true },
    'AUSTRALIA': '036',
    'AUSTRIA': '040',
    'AZERBAIYAN': '031',
    'BELGICA': '056',
    'BOLIVIA': '068',
    'BRASIL': '076',
    'CANADA': '124',
    'CATAR': '634',
    'CHILE': '152',
    'CHINA': '156',
    'COREA DEL SUR': '410',
    'COSTA RICA': '188',
    'CUBA': '192',
    'CURACAO': { iso: '531', dot: true },
    'DINAMARCA': '208',
    'ECUADOR': '218',
    'EGIPTO': '818',
    'EL SALVADOR': '222',
    'EMIRATOS ARABES UNIDOS': '784',
    'ESPANA': '724',
    'ESTADOS UNIDOS': '840',
    'FEDERACION DE RUSIA': '643',
    'FILIPINAS': '608',
    'FINLANDIA': '246',
    'FRANCIA': '250',
    'GHANA': '288',
    'GUATEMALA': '320',
    'HAITI': '332',
    'HONDURAS': '340',
    'HUNGRIA': '348',
    'INDIA': '356',
    'INDONESIA': '360',
    'IRLANDA': '372',
    'ISRAEL': '376',
    'ITALIA': '380',
    'JAMAICA': '388',
    'JAPON': '392',
    'KENIA': '404',
    'LIBANO': '422',
    'MALASIA': '458',
    'MARRUECOS': '504',
    'MEXICO': '484',
    'NICARAGUA': '558',
    'NORUEGA': '578',
    'NUEVA ZELANDA': '554',
    'ONU GINEBRA': null,
    'ONU NUEVA YORK': null,
    'PAISES BAJOS': '528',
    'PANAMA': '591',
    'PARAGUAY': '600',
    'PERU': '604',
    'POLONIA': '616',
    'PORTUGAL': '620',
    'REINO UNIDO': '826',
    'REPUBLICA DOMINICANA': '214',
    'SANTA SEDE': { iso: '336', dot: true },
    'SINGAPUR': { iso: '702', dot: true },
    'SUDAFRICA': '710',
    'SUECIA': '752',
    'SUIZA': '756',
    'TAILANDIA': '764',
    'TRINIDAD Y TOBAGO': '780',
    'TURQUIA': '792',
    'URUGUAY': '858',
    'VENEZUELA': '862',
    'VIETNAM': '704'
  };

  // Nombre para mostrar (español, con acentos) por clave normalizada.
  // titleCase() de ficha-builder.js lo derivaría sin acentos («Paises Bajos»);
  // este mapa conserva la ortografía correcta para chips y títulos.
  var ESTADO_NOMBRE_ES = {
    'ALEMANIA': 'Alemania', 'ARGELIA': 'Argelia', 'ARGENTINA': 'Argentina',
    'ARUBA': 'Aruba', 'AUSTRALIA': 'Australia', 'AUSTRIA': 'Austria',
    'AZERBAIYAN': 'Azerbaiyán', 'BELGICA': 'Bélgica', 'BOLIVIA': 'Bolivia',
    'BRASIL': 'Brasil', 'CANADA': 'Canadá', 'CATAR': 'Catar',
    'CHILE': 'Chile', 'CHINA': 'China', 'COREA DEL SUR': 'Corea del Sur',
    'COSTA RICA': 'Costa Rica', 'CUBA': 'Cuba', 'CURACAO': 'Curaçao',
    'DINAMARCA': 'Dinamarca', 'ECUADOR': 'Ecuador', 'EGIPTO': 'Egipto',
    'EL SALVADOR': 'El Salvador', 'EMIRATOS ARABES UNIDOS': 'Emiratos Árabes Unidos',
    'ESPANA': 'España', 'ESTADOS UNIDOS': 'Estados Unidos',
    'FEDERACION DE RUSIA': 'Federación de Rusia', 'FILIPINAS': 'Filipinas',
    'FINLANDIA': 'Finlandia', 'FRANCIA': 'Francia', 'GHANA': 'Ghana',
    'GUATEMALA': 'Guatemala', 'HAITI': 'Haití', 'HONDURAS': 'Honduras',
    'HUNGRIA': 'Hungría', 'INDIA': 'India', 'INDONESIA': 'Indonesia',
    'IRLANDA': 'Irlanda', 'ISRAEL': 'Israel', 'ITALIA': 'Italia',
    'JAMAICA': 'Jamaica', 'JAPON': 'Japón', 'KENIA': 'Kenia',
    'LIBANO': 'Líbano', 'MALASIA': 'Malasia', 'MARRUECOS': 'Marruecos',
    'MEXICO': 'México', 'NICARAGUA': 'Nicaragua', 'NORUEGA': 'Noruega',
    'NUEVA ZELANDA': 'Nueva Zelanda', 'ONU GINEBRA': 'ONU Ginebra',
    'ONU NUEVA YORK': 'ONU Nueva York', 'PAISES BAJOS': 'Países Bajos',
    'PANAMA': 'Panamá', 'PARAGUAY': 'Paraguay', 'PERU': 'Perú',
    'POLONIA': 'Polonia', 'PORTUGAL': 'Portugal', 'REINO UNIDO': 'Reino Unido',
    'REPUBLICA DOMINICANA': 'República Dominicana', 'SANTA SEDE': 'Santa Sede',
    'SINGAPUR': 'Singapur', 'SUDAFRICA': 'Sudáfrica', 'SUECIA': 'Suecia',
    'SUIZA': 'Suiza', 'TAILANDIA': 'Tailandia', 'TRINIDAD Y TOBAGO': 'Trinidad y Tobago',
    'TURQUIA': 'Turquia', 'URUGUAY': 'Uruguay', 'VENEZUELA': 'Venezuela',
    'VIETNAM': 'Vietnam'
  };
  // Nota: TURQUIA se muestra sin acento («Turquia») porque así viene en los
  // datos («TURQUIA»); el nombre oficial ISO actual es Türkiye (792), pero
  // los datos y la matriz usan Turquia. No se cambia aquí.

  // ---------- Conjuntos derivados de los datos (4-dic-2026) ----------
  // Claves normalizadas con embajada / con consulados, tal como salen de
  // datos_embajadores.js. Sirven para que clasificar() sea autocontenida
  // (sin depender de que EMBAJADAS/CONSULADOS estén cargados) y test-mapeo.js
  // los coteja contra el archivo vivo: si los datos cambian, el test avisa.
  var EMB_NORM = ['ALEMANIA','ARGELIA','ARGENTINA','AUSTRALIA','AUSTRIA','AZERBAIYAN','BELGICA','BOLIVIA','BRASIL','CANADA','CATAR','CHILE','CHINA','COREA DEL SUR','COSTA RICA','CUBA','DINAMARCA','ECUADOR','EGIPTO','EL SALVADOR','EMIRATOS ARABES UNIDOS','ESPANA','ESTADOS UNIDOS','FEDERACION DE RUSIA','FILIPINAS','FINLANDIA','FRANCIA','GHANA','GUATEMALA','HONDURAS','HUNGRIA','INDIA','INDONESIA','IRLANDA','ISRAEL','ITALIA','JAMAICA','JAPON','KENIA','LIBANO','MALASIA','MARRUECOS','MEXICO','NICARAGUA','NORUEGA','PAISES BAJOS','PANAMA','PARAGUAY','PERU','POLONIA','PORTUGAL','REINO UNIDO','REPUBLICA DOMINICANA','SANTA SEDE','SINGAPUR','SUDAFRICA','SUECIA','SUIZA','TAILANDIA','TRINIDAD Y TOBAGO','TURQUIA','URUGUAY','VENEZUELA','VIETNAM'];
  // EMB_NORM: las 64 territoriales con embajada (las 66 entradas de
  // EMBAJADAS menos las 2 misiones ONU). CON_NORM: las 66 claves
  // normalizadas con consulados (RUSIA ya va como FEDERACION DE RUSIA).
  var CON_NORM = ['ALEMANIA','ARGELIA','ARGENTINA','ARUBA','AUSTRALIA','AUSTRIA','AZERBAIYAN','BELGICA','BOLIVIA','BRASIL','CANADA','CHILE','CHINA','COREA DEL SUR','COSTA RICA','CUBA','CURACAO','ECUADOR','EGIPTO','EL SALVADOR','EMIRATOS ARABES UNIDOS','ESPANA','ESTADOS UNIDOS','FEDERACION DE RUSIA','FILIPINAS','FINLANDIA','FRANCIA','GHANA','GUATEMALA','HAITI','HONDURAS','HUNGRIA','INDIA','INDONESIA','IRLANDA','ISRAEL','ITALIA','JAMAICA','JAPON','KENIA','LIBANO','MALASIA','MARRUECOS','MEXICO','NICARAGUA','NORUEGA','NUEVA ZELANDA','PAISES BAJOS','PANAMA','PARAGUAY','PERU','POLONIA','PORTUGAL','REINO UNIDO','REPUBLICA DOMINICANA','SANTA SEDE','SINGAPUR','SUDAFRICA','SUECIA','SUIZA','TAILANDIA','TRINIDAD Y TOBAGO','TURQUIA','URUGUAY','VENEZUELA','VIETNAM'];

  // ---------- Utilidades ----------
  // isoDe(estado) -> "276" | null (null = misión sin territorio o sin entrada).
  function isoDe(estado) {
    var v = ESTADO_ISO[normEstado(estado)];
    if (v == null) return null;
    return typeof v === 'string' ? v : v.iso;
  }
  // esDot(estado) -> true solo para Aruba, Curaçao, Santa Sede y Singapur.
  function esDot(estado) {
    var v = ESTADO_ISO[normEstado(estado)];
    return !!(v && typeof v === 'object' && v.dot);
  }
  function nombreEs(estado) {
    return ESTADO_NOMBRE_ES[normEstado(estado)] || String(estado || '');
  }
  // clasificar(estado) -> 'embajada' | 'solo-consulados' |
  //   'mision-sin-territorio' | 'sin-representacion'.
  // 'embajada' incluye las dos misiones ONU (tienen embajador/misión, pero
  // sin territorio: clasificar() las distingue primero como
  // 'mision-sin-territorio'). 'solo-consulados' son Aruba, Curaçao, Haití y
  // Nueva Zelanda (tras normalizar HUNGRIA y el alias RUSIA, que sí tienen
  // embajada). Si se pasan datos vivos, se usan en vez de los conjuntos
  // derivados: clasificar(estado, { embajadas: EMBAJADAS, consulados: CONSULADOS }).
  function clasificar(estado, datos) {
    var n = normEstado(estado);
    if (!(n in ESTADO_ISO)) return 'sin-representacion';
    if (ESTADO_ISO[n] === null) return 'mision-sin-territorio';
    var emb, con;
    if (datos && datos.embajadas && datos.consulados) {
      emb = datos.embajadas.some(function (r) { return normEstado(r.estado) === n; });
      con = datos.consulados.some(function (r) { return normEstado(r.estado) === n; });
    } else {
      emb = EMB_NORM.indexOf(n) !== -1;
      con = CON_NORM.indexOf(n) !== -1;
    }
    if (emb) return 'embajada';
    if (con) return 'solo-consulados';
    return 'sin-representacion';
  }

  var api = {
    ESTADO_ISO: ESTADO_ISO, ESTADO_NOMBRE_ES: ESTADO_NOMBRE_ES,
    EMB_NORM: EMB_NORM, CON_NORM: CON_NORM,
    normEstado: normEstado, isoDe: isoDe, esDot: esDot,
    nombreEs: nombreEs, clasificar: clasificar
  };
  root.ESTADO_ISO = ESTADO_ISO;
  root.ESTADO_NOMBRE_ES = ESTADO_NOMBRE_ES;
  root.normEstado = normEstado;
  root.isoDe = isoDe;
  root.esDot = esDot;
  root.nombreEs = nombreEs;
  root.clasificar = clasificar;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis);



// ficha-builder.js — Mapa mundial (repositorio juanbogotag-sketch/organigramas-dod-jcs)
// Constructores de HTML (string building, JS vanilla, sin dependencias) para
// la vista de país, los chips, la línea de conteos y la fila aparte.
// Reutiliza las clases de css/embajadores.css (#modal, .mbox, .mhead,
// .mhead img 150x194, .mhead .phx, .fld, .row .phx, .row, .ver) y la
// estructura de la ficha de js/embajadores.js (openPerson / cardHTML):
// mismo orden de campos, mismas claves 'e'+i / 'c'+i, mismo cargoLinea y
// mismo tipoCorto. La página (mapa-mundial.html) debe cargar, en orden:
//   js/datos_embajadores.js, js/mapeo-estado-iso.js, js/ficha-builder.js
// y css/embajadores.css. El coordinador conecta los clics (chips y botones
// .ver) con buildCountryView() y openPersonModal().
//
// Foto: hoy NINGUNA entrada trae `foto` (0 de 188, 4-dic-2026; el
// coordinador de fotos la agrega en paralelo). Todo el código tolera que
// `p.foto` falte: en ese caso se muestra el círculo de iniciales .phx.
// Cuando `p.foto` exista, se usa <img> con las mismas dimensiones que
// .mhead img (150x194, object-fit cover) o .row .phx (82x106) según el sitio.
//
// Uso en el navegador: window.MapaMundialFicha.{ buildCountryView,
// buildChips, countsLine, buildSeparateRow, openPersonModal, ... }.
// En Node: module.exports (los datos se pasan como 2º argumento o por
// globales EMBAJADAS/CONSULADOS).
(function (root) {
  'use strict';

  // ---------- Utilidades (mismo espíritu que embajadores.js) ----------
  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }
  function norm(s) {
    return String(s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
  }
  // normEstado del mapeo si está cargado; si no, normalización local
  // (incluye el alias RUSIA -> FEDERACION DE RUSIA).
  function normEstado(s) {
    if (typeof root.normEstado === 'function') return root.normEstado(s);
    var n = String(s == null ? '' : s)
      .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
      .toUpperCase().replace(/\s+/g, ' ').trim();
    return n === 'RUSIA' ? 'FEDERACION DE RUSIA' : n;
  }
  function isoDe(estado) {
    if (typeof root.isoDe === 'function') return root.isoDe(estado);
    return null;
  }
  function nombreEs(estado) {
    if (typeof root.nombreEs === 'function') return root.nombreEs(estado);
    return titleCase(estado);
  }
  var MIN = { de: 1, del: 1, la: 1, el: 1, los: 1, las: 1, y: 1, en: 1, e: 1 };
  function titleCase(s) {
    s = String(s || '').trim();
    if (s !== s.toUpperCase()) return s;
    return s.toLowerCase().split(/\s+/).map(function (w, i) {
      return (i > 0 && MIN[w]) ? w : (w.charAt(0).toUpperCase() + w.slice(1));
    }).join(' ');
  }
  function tipoCorto(t) {
    var x = norm(t);
    if (/encarg/.test(x)) return 'En encargo';
    if (/provisionalidad/.test(x)) return 'Provisionalidad';
    if (/carrera/.test(x)) return 'Carrera Diplomática';
    if (/libre/.test(x)) return 'Libre nombramiento';
    return 'Otro';
  }
  function initials(name) {
    return String(name || '').replace(/\(.*?\)/g, '').split(/\s+/)
      .filter(Boolean).slice(0, 2).map(function (w) { return w[0]; })
      .join('').toUpperCase();
  }
  function linkify(s) {
    return esc(s).replace(/(https?:\/\/[^\s|]+)/g,
      '<a href="$1" target="_blank" rel="noopener">$1</a>');
  }
  // fld(): igual que en embajadores.js — no muestra el campo si está vacío
  // o es exactamente '-'. Los «Por confirmar» y demás textos SÍ se muestran
  // tal cual (ver NOTA-ficha.md).
  function fld(label, value, links) {
    if (!value || !String(value).trim() || String(value).trim() === '-') return '';
    return '<div class="fld"><b>' + esc(label) + '</b><p>' +
      (links ? linkify(value) : esc(value)) + '</p></div>';
  }

  // ---------- Misiones extra (estáticas, 4 dic 2026, tanda 2) ----------
  // La Misión Permanente ante la OEA NO está en datos_embajadores.js
  // (que solo trae embajadas/consulados por estado) y se añade aquí como
  // entrada estática con los mismos campos que una embajada, para que use
  // el mismo camino de tarjeta y ficha modal (cardHTML/personFichaHTML).
  // Datos VERIFICADOS en fuentes primarias (ver NOTA-tanda2.md):
  // jefe actual Alejandro Ordóñez Maldonado — NO Adriana Maldonado Ruiz,
  // que pasó a Representante Alterna (lista OEA RC.31, 1 oct 2026).
  // Foto: img/mapa-mundial/ordonez-maldonado.jpg (Cancillería, 15 sep 2026).
  var MISIONES_EXTRA = [
    {
      key: 'm-oea', cat: 'embajadas',
      nombre: 'Alejandro Ordóñez Maldonado',
      estado: 'OEA',
      lugar: 'Misión Permanente ante la OEA',
      cargoLinea: 'Misión Permanente de Colombia ante la OEA',
      tipoCorto: 'Libre nombramiento',
      abarca: 'Misión Permanente de Colombia ante la Organización de los Estados Americanos (OEA), con sede en Washington D.C., Estados Unidos.',
      profesion: 'Abogado',
      universidad: 'Universidad Santo Tomás de Bucaramanga',
      posgrados: 'Especialización en Derecho Administrativo',
      univ_posgrado: 'Universidad Santo Tomás de Bucaramanga',
      fecha: '4 de septiembre de 2026 (Decreto 1365 de 2026); posesionado el 15 de septiembre de 2026',
      nombramiento: 'Libre Nombramiento y Remoción',
      partido: '-',
      relacion_si: '-',
      relacion: '-',
      datos: 'Procurador General de la Nación 2009–2016 (primer reelegido en el cargo); Magistrado del Consejo de Estado 2000–2008 y Presidente del Consejo de Estado 2004–2005; Magistrado y Presidente del Tribunal Administrativo de Santander 1996–2000; Concejal de Bucaramanga 1986–1989; Embajador ante la OEA de septiembre de 2018 a agosto de 2022 (ya había ocupado el cargo). Representante Alterna ante la OEA: Ministra Adriana Maldonado Ruiz.',
      fuentes: 'Cancillería: https://cancilleria.gov.co/sala-de-prensa/noticias/canciller-posesiona-al-nuevo-embajador-de-colombia-ante-la-oea-alejandro-ordonez | Decreto 1365 del 4 de septiembre de 2026',
      foto: 'img/mapa-mundial/ordonez-maldonado.jpg'
    }
  ];

  // ---------- Datos ----------
  // datos = { embajadas, consulados }; por defecto los globales.
  function getDatos(datos) {
    if (datos && datos.embajadas && datos.consulados) return datos;
    // OJO: datos_embajadores.js declara `const EMBAJADAS`, que NO queda
    // como propiedad de window/globalThis; hay que leerla como identificador
    // libre (typeof es seguro aunque no exista). Lo mismo en Node.
    var emb = (typeof EMBAJADAS !== 'undefined') ? EMBAJADAS : [];
    var con = (typeof CONSULADOS !== 'undefined') ? CONSULADOS : [];
    return { embajadas: emb, consulados: con };
  }
  // PEOPLE con las mismas claves y campos derivados que embajadores.js.
  function buildPeople(datos) {
    var d = getDatos(datos);
    var people = [];
    d.embajadas.forEach(function (r, i) {
      people.push(Object.assign({}, r, {
        key: 'e' + i, cat: 'embajadas',
        lugar: titleCase(r.estado),
        cargoLinea: 'Embajada de Colombia en ' + titleCase(r.estado),
        tipoCorto: tipoCorto(r.nombramiento)
      }));
    });
    d.consulados.forEach(function (r, i) {
      people.push(Object.assign({}, r, {
        key: 'c' + i, cat: 'consulados',
        lugar: titleCase(r.estado),
        cargoLinea: 'Consulado de Colombia en ' + r.ciudad + ', ' + titleCase(r.estado),
        tipoCorto: tipoCorto(r.nombramiento)
      }));
    });
    // Misiones extra estáticas (OEA, tanda 2): misma forma que una
    // embajada, para que tarjeta y ficha usen el mismo camino.
    MISIONES_EXTRA.forEach(function (m) { people.push(Object.assign({}, m)); });
    return people;
  }
  function byKeyMap(people) {
    var m = {};
    people.forEach(function (p) { m[p.key] = p; });
    return m;
  }
  // Clave normalizada -> ISO (string) o null; '' si no hay entrada.
  function isoForNormKey(nkey) {
    var v = (typeof root.ESTADO_ISO !== 'undefined') ? root.ESTADO_ISO[nkey] : undefined;
    if (v == null) return null;
    return typeof v === 'string' ? v : v.iso;
  }
  function normKeyForIso(iso) {
    if (typeof root.ESTADO_ISO === 'undefined') return null;
    var keys = Object.keys(root.ESTADO_ISO);
    for (var i = 0; i < keys.length; i++) {
      var v = root.ESTADO_ISO[keys[i]];
      var code = (v == null) ? null : (typeof v === 'string' ? v : v.iso);
      if (code === String(iso)) return keys[i];
    }
    return null;
  }

  // ---------- Ficha de una persona (fragmento HTML) ----------
  // Cabecera: foto 150x194 si p.foto existe; si no, círculo .phx con
  // iniciales (clase exacta de embajadores.css: .mhead .phx, 110px).
  function personHeadHTML(p) {
    var foto = p.foto
      ? '<img src="' + esc(p.foto) + '" alt="' + esc(p.nombre) + '">'
      : '<div class="phx" aria-hidden="true">' + esc(initials(p.nombre)) + '</div>';
    return '<div class="mhead">' + foto +
      '<h2>' + esc(p.nombre) + '</h2>' +
      '<div class="mtitle">' + esc(p.cargoLinea) + '</div>' +
      '<div class="morg">' + esc(p.tipoCorto) +
      ((p.partido && p.partido !== '-') ? ' · ' + esc(p.partido) : '') + '</div></div>';
  }
  // Campos en EL MISMO ORDEN que openPerson() en embajadores.js:
  // abarca/ciudad, profesión, universidad, posgrados/univ_posgrado (embajada)
  // o escalafón (consulado), fecha, nombramiento, partido, relación, datos,
  // fuentes (con enlaces).
  function personFieldsHTML(p) {
    var h = '';
    if (p.cat === 'embajadas') {
      h += fld('Concurrencias y otros estados que abarca', p.abarca);
    } else {
      h += fld('Ciudad o circunscripción', p.ciudad);
      h += fld('Otros territorios que abarca', p.abarca);
    }
    h += fld('Profesión', p.profesion);
    h += fld('Procedencia universitaria', p.universidad);
    if (p.cat === 'embajadas') {
      h += fld('Estudios de posgrado y otros cursos', p.posgrados);
      h += fld('Procedencia universitaria (posgrado)', p.univ_posgrado);
    } else {
      h += fld('¿Está en el escalafón de la Carrera Diplomática?', p.escalafon);
    }
    h += fld('Fecha de nombramiento', p.fecha);
    h += fld('Tipo de nombramiento', p.nombramiento);
    h += fld('Partido político', p.partido);
    var rel = (p.relacion_si && p.relacion_si !== '-' ? p.relacion_si : '') +
      (p.relacion && p.relacion !== '-'
        ? ((p.relacion_si && p.relacion_si !== '-') ? ' — ' : '') + p.relacion : '');
    h += fld('Relación con el gobierno actual', rel);
    h += fld('Datos adicionales', p.datos);
    h += fld('Fuentes', p.fuentes, true);
    return h;
  }
  function personFichaHTML(p) {
    return personHeadHTML(p) + '<div class="mfields">' + personFieldsHTML(p) + '</div>';
  }

  // Tarjeta de lista (igual que cardHTML en embajadores.js): foto si existe
  // (img .phx 82x106) o círculo/rectángulo .phx con iniciales; nombre,
  // cargoLinea, profesión + fecha, extracto de datos y botón «Ver ficha».
  function cardHTML(p) {
    var fp = p.datos ? p.datos.slice(0, 190) + (p.datos.length > 190 ? '…' : '') : '';
    var avatar = p.foto
      ? '<img class="phx" src="' + esc(p.foto) + '" alt="' + esc(p.nombre) + '">'
      : '<div class="phx">' + esc(initials(p.nombre)) + '</div>';
    return '<div class="row" data-key="' + p.key + '">' + avatar +
      '<div class="info"><div class="nm">' + esc(p.nombre) + '</div>' +
      '<div class="ti">' + esc(p.cargoLinea) + '</div>' +
      '<div class="og">' + esc(p.profesion || '') +
      (p.fecha ? ' · Nombramiento: ' + esc(p.fecha) : '') + '</div>' +
      (fp ? '<p class="fp">' + esc(fp) + '</p>' : '') +
      '<button type="button" class="ver" data-key="' + p.key + '">Ver ficha completa</button></div></div>';
  }

  // ---------- (a) Vista de país ----------
  // buildCountryView(iso, datos?, pred?) -> HTML.
  // Si hay embajada: su ficha completa primero; debajo, los consulados del
  // país (ordenados por ciudad) como tarjetas con botón «Ver ficha» (cada
  // botón abre la ficha modal de ese cónsul con openPersonModal(key)).
  // Si solo hay consulados: la lista directamente. Si el ISO es null o no
  // hay representación: '' (las misiones ONU van en buildSeparateRow()).
  // pred (tanda 3, opcional): función persona -> boolean. Si se pasa, la
  // vista muestra SOLO las personas que cumplen (si el embajador no
  // cumple pero un cónsul sí, muestra a ese cónsul); si nadie cumple, la
  // vista queda vacía con el mensaje «Ninguna persona de este país cumple
  // los filtros» en vez de ''. Sin pred, comportamiento de antes.
  function buildCountryView(iso, datos, pred) {
    var nkey = normKeyForIso(iso);
    if (!nkey) return '';
    var people = buildPeople(datos);
    var emb = null;
    var cons = [];
    people.forEach(function (p) {
      if (normEstado(p.estado) !== nkey) return;
      if (pred && !pred(p)) return;
      if (p.cat === 'embajadas') emb = p;
      else cons.push(p);
    });
    var nombre = nombreEs(nkey);
    if (!emb && !cons.length) {
      if (!pred) return '';
      return '<section class="countryview" data-iso="' + esc(String(iso)) +
        '" data-estado="' + esc(nkey) + '">' +
        '<h2>' + esc(nombre) + '</h2>' +
        '<p class="mm-nomatch">Ninguna persona de este país cumple los filtros.</p></section>';
    }
    cons.sort(function (a, b) {
      return String(a.ciudad).localeCompare(String(b.ciudad), 'es');
    });
    var h = '<section class="countryview" data-iso="' + esc(String(iso)) +
      '" data-estado="' + esc(nkey) + '">' +
      '<h2>' + esc(nombre) + '</h2>';
    if (emb) {
      h += '<div class="country-emb">' + personFichaHTML(emb) + '</div>';
    }
    if (cons.length) {
      h += '<div class="gname"><span>Consulados (' + cons.length + ')</span></div>' +
        cons.map(cardHTML).join('');
    }
    return h + '</section>';
  }

  // ---------- (b) Chips ----------
  // Un chip por país con representación territorial (68), orden alfabético
  // por nombre en español, con data-iso. Clase .a3cmap-chip (la de
  // informes.css / mapa-solo.js); el coordinador decide el CSS final.
  function listCountries(datos) {
    var d = getDatos(datos);
    var seen = {};
    var out = [];
    function add(r) {
      var nkey = normEstado(r.estado);
      if (isoForNormKey(nkey) == null) return; // ONU: fila aparte, no chip
      if (seen[nkey]) return;
      seen[nkey] = true;
      out.push({ iso: isoForNormKey(nkey), estado: nkey, nombre: nombreEs(nkey) });
    }
    d.embajadas.forEach(add);
    d.consulados.forEach(add);
    out.sort(function (a, b) { return a.nombre.localeCompare(b.nombre, 'es'); });
    return out;
  }
  function buildChips(datos) {
    return listCountries(datos).map(function (c) {
      return '<button type="button" class="a3cmap-chip" data-iso="' + esc(c.iso) +
        '" data-estado="' + esc(c.estado) + '">' + esc(c.nombre) + '</button>';
    }).join('');
  }

  // ---------- (c) Línea de conteos ----------
  // «66 embajadas · 122 consulados · 68 países» — N calculado, no hardcodeado.
  // «Países» cuenta solo territorios con representación (excluye las 2 ONU).
  function countsLine(datos) {
    var d = getDatos(datos);
    var nPaises = listCountries(datos).length;
    return d.embajadas.length + ' embajadas · ' + d.consulados.length +
      ' consulados · ' + nPaises + ' países';
  }

  // ---------- (d) Fila aparte ----------
  // «Organismos internacionales y misiones»: ONU NUEVA YORK, ONU GINEBRA
  // y (tanda 2) la Misión Permanente ante la OEA, como tarjetas con botón
  // «Ver ficha» (abre su ficha modal). Orden fijo: Nueva York, Ginebra, OEA.
  function buildSeparateRow(datos) {
    var people = buildPeople(datos);
    var misiones = people.filter(function (p) {
      var n = normEstado(p.estado);
      return p.cat === 'embajadas' &&
        (n === 'ONU NUEVA YORK' || n === 'ONU GINEBRA' || n === 'OEA');
    });
    var ORDEN = { 'ONU NUEVA YORK': 0, 'ONU GINEBRA': 1, 'OEA': 2 };
    misiones.sort(function (a, b) {
      return ORDEN[normEstado(a.estado)] - ORDEN[normEstado(b.estado)];
    });
    if (!misiones.length) return '';
    return '<section class="separaterow" aria-label="Organismos internacionales y misiones">' +
      '<h2>Organismos internacionales y misiones</h2>' +
      misiones.map(cardHTML).join('') + '</section>';
  }

  // ---------- (e) Índice de búsqueda (tanda 2) ----------
  // Un resultado por país con representación territorial (68) y uno por
  // misión de la fila aparte (3). Cada resultado: label (lo que se muestra),
  // sub (nombre del embajador/jefe de misión), iso (países) o key (misiones),
  // y hay (texto normalizado sin tildes para filtrar).
  function listMissions(datos) {
    var people = buildPeople(datos);
    var out = [];
    people.forEach(function (p) {
      var n = normEstado(p.estado);
      if (p.cat !== 'embajadas') return;
      if (n === 'ONU NUEVA YORK') out.push({ key: p.key, nombre: 'ONU Nueva York', jefe: p.nombre, orden: 0 });
      else if (n === 'ONU GINEBRA') out.push({ key: p.key, nombre: 'ONU Ginebra', jefe: p.nombre, orden: 1 });
      else if (n === 'OEA') out.push({ key: p.key, nombre: 'Misión Permanente ante la OEA', jefe: p.nombre, orden: 2 });
    });
    out.sort(function (a, b) { return a.orden - b.orden; });
    return out;
  }
  function buildSearchIndex(datos) {
    var idx = listCountries(datos).map(function (c) {
      return { label: c.nombre, sub: '', iso: c.iso, key: null, hay: '' };
    });
    // sub del país: nombre del embajador, si lo hay (para buscar por él).
    var people = buildPeople(datos);
    idx.forEach(function (r) {
      var emb = null;
      people.forEach(function (p) {
        if (p.cat === 'embajadas' && isoForNormKey(normEstado(p.estado)) === r.iso) emb = p;
      });
      if (emb) r.sub = emb.nombre;
    });
    listMissions(datos).forEach(function (m) {
      idx.push({ label: m.nombre, sub: m.jefe, iso: null, key: m.key, hay: '' });
    });
    idx.forEach(function (r) { r.hay = norm(r.label + ' ' + r.sub); });
    return idx;
  }
  // searchIndex(q, datos?) -> resultados cuyo hay contiene q normalizado.
  function searchIndex(q, datos) {
    var nq = norm(q);
    if (!nq) return [];
    return buildSearchIndex(datos).filter(function (r) {
      return r.hay.indexOf(nq) !== -1;
    });
  }

  // ---------- Ficha modal (igual que openPerson en embajadores.js) ----------
  // Rellena el modal existente (#mava, #mname, #mtitle, #morg, #mfields,
  // #modal) y lo muestra. Si p.foto existe, #mava muestra la foto
  // (img 150x194); si no, las iniciales (mismo comportamiento que
  // embajadores.js, que solo pone iniciales). Requiere DOM.
  function openPersonModal(key, datos) {
    var people = buildPeople(datos);
    var byKey = byKeyMap(people);
    var p = byKey[key];
    if (!p || typeof document === 'undefined') return false;
    var mava = document.querySelector('#mava');
    if (mava) {
      if (p.foto) {
        mava.innerHTML = '<img src="' + esc(p.foto) + '" alt="' + esc(p.nombre) + '">';
      } else {
        mava.innerHTML = '';
        mava.textContent = initials(p.nombre);
      }
    }
    var mname = document.querySelector('#mname');
    if (mname) mname.textContent = p.nombre;
    var mtitle = document.querySelector('#mtitle');
    if (mtitle) mtitle.textContent = p.cargoLinea;
    var morg = document.querySelector('#morg');
    if (morg) {
      morg.textContent = p.tipoCorto + ((p.partido && p.partido !== '-') ? ' · ' + p.partido : '');
    }
    var mfields = document.querySelector('#mfields');
    if (mfields) mfields.innerHTML = personFieldsHTML(p);
    var modal = document.querySelector('#modal');
    if (modal) {
      modal.hidden = false;
      document.body.style.overflow = 'hidden';
    }
    return true;
  }

  var api = {
    esc: esc, norm: norm, normEstado: normEstado, titleCase: titleCase,
    tipoCorto: tipoCorto, initials: initials, linkify: linkify, fld: fld,
    buildPeople: buildPeople, byKeyMap: byKeyMap,
    personHeadHTML: personHeadHTML, personFieldsHTML: personFieldsHTML,
    personFichaHTML: personFichaHTML, cardHTML: cardHTML,
    buildCountryView: buildCountryView, listCountries: listCountries,
    buildChips: buildChips, countsLine: countsLine,
    buildSeparateRow: buildSeparateRow, openPersonModal: openPersonModal,
    MISIONES_EXTRA: MISIONES_EXTRA, listMissions: listMissions,
    buildSearchIndex: buildSearchIndex, searchIndex: searchIndex
  };
  root.MapaMundialFicha = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis);



// filtros-mapa.js — Panel de filtros + auto-zoom por continente (tanda 3,
// 4 dic 2026, orden de Juan).
//
// Este módulo es PURO (sin DOM): normalizadores, opciones de filtro,
// coincidencia AND y cálculo de auto-zoom. El cableado (panel <aside>,
// recolorMap(), buscador, vista de país) vive en la IIFE final de
// mapa-mundial.js y usa estas funciones. Uso en el navegador:
// window.MapaMundialFiltros.{...}. En Node: module.exports.
// ============================================================================
(function (root) {
  'use strict';

  // ---------- Normalización de estado (idéntica a la del mapeo) ----------
  // Mayúsculas, sin acentos (NFD + quitar combinantes), espacios
  // colapsados. Alias: RUSIA -> FEDERACION DE RUSIA (en consulados el
  // estado es «RUSIA» y en embajadas «FEDERACIÓN DE RUSIA»: mismo país).
  var ALIAS_ESTADO = { 'RUSIA': 'FEDERACION DE RUSIA' };
  function normEstado(s) {
    var n = String(s == null ? '' : s)
      .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
      .toUpperCase().replace(/\s+/g, ' ').trim();
    return ALIAS_ESTADO[n] || n;
  }

  // ---------- Tabla estado normalizado -> continente ----------
  // Tabla del encargo (tanda 3): 68 estados territoriales con
  // representación + 3 misiones (ONU Nueva York -> América, ONU Ginebra
  // -> Europa, OEA (Washington) -> América). Claves normalizadas con
  // normEstado(). La cobertura 100% se verifica en test-tanda3.js: todo
  // estado de js/datos_embajadores.js + la misión OEA tiene continente.
  var CONTINENTE_DE_ESTADO = {
    'ARGENTINA': 'América', 'ARUBA': 'América', 'BOLIVIA': 'América',
    'BRASIL': 'América', 'CANADA': 'América', 'CHILE': 'América',
    'COSTA RICA': 'América', 'CUBA': 'América', 'CURACAO': 'América',
    'ECUADOR': 'América', 'EL SALVADOR': 'América',
    'ESTADOS UNIDOS': 'América', 'GUATEMALA': 'América',
    'HAITI': 'América', 'HONDURAS': 'América', 'JAMAICA': 'América',
    'MEXICO': 'América', 'NICARAGUA': 'América', 'PANAMA': 'América',
    'PARAGUAY': 'América', 'PERU': 'América',
    'REPUBLICA DOMINICANA': 'América', 'TRINIDAD Y TOBAGO': 'América',
    'URUGUAY': 'América', 'VENEZUELA': 'América',
    'ALEMANIA': 'Europa', 'AUSTRIA': 'Europa', 'BELGICA': 'Europa',
    'DINAMARCA': 'Europa', 'ESPANA': 'Europa', 'FINLANDIA': 'Europa',
    'FRANCIA': 'Europa', 'HUNGRIA': 'Europa', 'IRLANDA': 'Europa',
    'ITALIA': 'Europa', 'NORUEGA': 'Europa', 'PAISES BAJOS': 'Europa',
    'POLONIA': 'Europa', 'PORTUGAL': 'Europa', 'REINO UNIDO': 'Europa',
    'SANTA SEDE': 'Europa', 'SUECIA': 'Europa', 'SUIZA': 'Europa',
    'FEDERACION DE RUSIA': 'Europa',
    'ARGELIA': 'África', 'EGIPTO': 'África', 'GHANA': 'África',
    'KENIA': 'África', 'MARRUECOS': 'África', 'SUDAFRICA': 'África',
    'AZERBAIYAN': 'Asia', 'CATAR': 'Asia', 'CHINA': 'Asia',
    'COREA DEL SUR': 'Asia', 'EMIRATOS ARABES UNIDOS': 'Asia',
    'FILIPINAS': 'Asia', 'INDIA': 'Asia', 'INDONESIA': 'Asia',
    'ISRAEL': 'Asia', 'JAPON': 'Asia', 'LIBANO': 'Asia',
    'MALASIA': 'Asia', 'SINGAPUR': 'Asia', 'TAILANDIA': 'Asia',
    'TURQUIA': 'Asia', 'VIETNAM': 'Asia',
    'AUSTRALIA': 'Oceanía', 'NUEVA ZELANDA': 'Oceanía',
    'ONU NUEVA YORK': 'América', 'ONU GINEBRA': 'Europa', 'OEA': 'América'
  };

  // ---------- Ventanas lon/lat por continente (solo para el cálculo offline
  // de CONTINENT_BBOX; se dejan aquí para que el cálculo sea reproducible)
  // ----------
  // Sin recorte, dos geometrías del atlas estirarían el bbox de Europa
  // hasta cubrir todo el mapa: Francia incluye la Guayana Francesa
  // (lon ≈ -54…-51, x ≈ 348) y la Federación de Rusia cruza el
  // antimeridiano (lon -180…180, x 0…1000). El recorte conserva solo los
  // vértices dentro de la ventana geográfica de cada continente, que es
  // la extensión que el auto-zoom debe encuadrar. Las ventanas son las
  // extensiones geográficas habituales de cada continente.
  var CONTINENT_WINDOWS = {
    'América': { lon: [-170, -30], lat: [-60, 75] },
    'Europa': { lon: [-25, 45], lat: [35, 72] },
    'África': { lon: [-20, 55], lat: [-40, 38] },
    'Asia': { lon: [25, 180], lat: [-12, 78] },
    'Oceanía': { lon: [110, 180], lat: [-50, 0] }
  };

  // ---------- Bounding box por continente (unidades del viewBox 1000x500)
  // ----------
  // Calculados offline desde world-atlas countries-110m (js/world-110m.json)
  // con project() del módulo de geometría (x = (lon+180)/360*1000,
  // y = (90-lat)/180*500): vértices de la geometría de cada país CON
  // representación colombiana, recortados a CONTINENT_WINDOWS, más los 4
  // marcadores circulares por sus lon/lat conocidas (Aruba, Curaçao,
  // Vaticano, Singapur; en la práctica caen dentro del bbox de su
  // continente, pero el cálculo los incluye como pide el encargo).
  // Los bbox son SIN margen: el margen (~5%) lo aplica zoomFitFor().
  // Método y script de cálculo: ver NOTA-tanda3.md (los valores se
  // re-computan de forma independiente en test-tanda3.js).
  // NOTA: los rangos «≈» del encargo (América x≈0–330, Europa x≈460–580,
  // África x≈470–610, Asia x≈580–1000, Oceanía x≈830–1000) eran
  // estimaciones visuales; estos son los valores reales derivados del
  // atlas (p. ej. América llega a x≈403 por el extremo oriental de
  // Brasil, y Asia a x≈904 por Japón; Rusia no llega a x=1000 porque su
  // geometría se recorta a la ventana europea).
  var CONTINENT_BBOX = {
    'América': { x0: 28.66, y0: 41.67, x1: 403.52, y1: 404.48 },
    'Europa': { x0: 472.28, y0: 52.26, x1: 623.72, y1: 150.15 },
    'África': { x0: 452.72, y0: 146.89, x1: 616.27, y1: 346.72 },
    'Asia': { x0: 572.35, y0: 101.50, x1: 904.29, y1: 278.78 },
    'Oceanía': { x0: 814.83, y0: 279.63, x1: 995.88, y1: 379.56 }
  };

  // ---------- Tipo de nombramiento ----------
  // REGLAS (tanda 3; NO reutilizar tipoCorto() tal cual: ese chequea
  // «carrera» antes que «libre» y clasificaría mal a Alemania, cuyo
  // nombramiento es «Carrera Diplomática (rango); cargo de libre
  // nombramiento y remoción»):
  //   1. contiene «cargo de libre nombramiento» -> Libre Nombramiento
  //      (caso Alemania: la matriz lo cuenta como Libre, aunque el rango
  //      sea de carrera; la frase exacta manda sobre «carrera»).
  //   2. si no, contiene «libre» -> Libre Nombramiento.
  //   3. contiene «carrera» -> Carrera Diplomática.
  //   4. contiene «provisionalidad» -> Provisionalidad.
  //   5. contiene «encarg» -> En encargo.
  //   6. resto (incluidos «-», «Por confirmar», «En propiedad»,
  //      «En comisión», «Sin verificar», «Suprimido») -> «Otro / Sin
  //      clasificar». (La opción «Sin información» del panel NO se usa
  //      para el tipo: el normalizador de tipo es total y su resto es
  //      esta categoría; «Sin información» vale para profesión,
  //      universidad y partido, donde la opción ES el valor crudo.)
  var TIPO_DOMINIO = ['Libre Nombramiento', 'Carrera Diplomática',
    'Provisionalidad', 'En encargo', 'Otro / Sin clasificar'];
  function normTxt(s) {
    return String(s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
  }
  function tipoFiltro(nombramiento) {
    var x = normTxt(nombramiento);
    if (x.indexOf('cargo de libre nombramiento') !== -1) return 'Libre Nombramiento';
    if (x.indexOf('libre') !== -1) return 'Libre Nombramiento';
    if (x.indexOf('carrera') !== -1) return 'Carrera Diplomática';
    if (x.indexOf('provisionalidad') !== -1) return 'Provisionalidad';
    if (x.indexOf('encarg') !== -1) return 'En encargo';
    return 'Otro / Sin clasificar';
  }

  // ---------- Género ----------
  // generoMap: window.GENERO_EMBAJADORES (js/genero-embajadores.js), con
  // claves 'e0'..'e65', 'c0'..'c121', 'm-oea' y valores 'M' / 'H' /
  // 'Sin clasificar' / 'sin persona'. Sin entrada -> «Sin clasificar»
  // (persona nombrada sin señal fiable; nunca se adivina). «sin persona»
  // son las sedes sin persona nombrada (5 embajadas + 19 consulados).
  var GENERO_OPCIONES = [
    { value: 'M', label: 'Mujeres' },
    { value: 'H', label: 'Hombres' },
    { value: 'Sin clasificar', label: 'Sin clasificar' },
    { value: 'sin persona', label: 'Sin persona' }
  ];
  function generoDe(p, generoMap) {
    var g = generoMap ? generoMap[p.key] : undefined;
    if (g === 'M' || g === 'H' || g === 'Sin clasificar' || g === 'sin persona') return g;
    return 'Sin clasificar';
  }

  // ---------- Continente ----------
  var CONTINENTE_DOMINIO = ['América', 'Europa', 'África', 'Asia', 'Oceanía'];
  function continenteDe(estado) {
    return CONTINENTE_DE_ESTADO[normEstado(estado)] || null;
  }

  // ---------- Valores de profesión / universidad / partido ----------
  // SIN_INFO: valor centinela del <select> para «Sin información».
  // Es «Sin información» un valor crudo que sea vacío, exactamente '-'
  // o exactamente 'Por confirmar' (sin distinguir mayúsculas). NO se
  // esconden: son una opción seleccionable más, con su conteo.
  var SIN_INFO = '__sininfo__';
  function esSinInfo(v) {
    if (v == null) return true;
    var t = String(v).trim();
    return t === '' || t === '-' || t.toLowerCase() === 'por confirmar';
  }
  // Clave de agrupación: trim, colapsar espacios, sin distinguir
  // mayúsculas. NO se quitan acentos (el encargo solo pide esas tres
  // reglas): «Ingeniería» e «Ingenieria» serían grupos distintos.
  function normValor(s) {
    return String(s == null ? '' : s).trim().replace(/\s+/g, ' ').toLowerCase();
  }
  // Forma para mostrar: el valor crudo con trim y espacios colapsados,
  // conservando sus mayúsculas y acentos originales.
  function displayValor(s) {
    return String(s == null ? '' : s).trim().replace(/\s+/g, ' ');
  }

  // ---------- Opciones de filtro ----------
  // buildFilterOptions(people, generoMap) -> { tipo, genero, profesion,
  // universidad, partido, continente }, cada una un array de
  // { value, label, count } ordenado por frecuencia descendente y, en
  // empate, alfabético por label (localeCompare 'es').
  //   - tipo / género / continente: el DOMINIO es cerrado (el del
  //     normalizador / la tabla); los conteos son dinámicos. Las opciones
  //     con conteo 0 se muestran igualmente (p. ej. «Sin clasificar (0)»),
  //     para que el dominio sea visible y seleccionable.
  //   - profesión / universidad / partido: las opciones SE GENERAN desde
  //     los datos (nunca hardcodeadas): un grupo por valor normalizado,
  //     con la forma original más frecuente como label (empate entre
  //     formas: la primera alfabéticamente), más «Sin información» si hay
  //     valores sin información.
  function byCountDesc(a, b) {
    if (b.count !== a.count) return b.count - a.count;
    return String(a.label).localeCompare(String(b.label), 'es');
  }
  function groupField(people, field) {
    var groups = {};
    var sinInfo = 0;
    people.forEach(function (p) {
      var v = p[field];
      if (esSinInfo(v)) { sinInfo++; return; }
      var k = normValor(v);
      if (!groups[k]) groups[k] = { key: k, forms: {}, count: 0 };
      var g = groups[k];
      g.count++;
      var disp = displayValor(v);
      g.forms[disp] = (g.forms[disp] || 0) + 1;
    });
    var opts = Object.keys(groups).map(function (k) {
      var g = groups[k];
      var best = null, bestN = -1;
      Object.keys(g.forms).sort().forEach(function (f) {
        if (g.forms[f] > bestN) { bestN = g.forms[f]; best = f; }
      });
      return { value: k, label: best, count: g.count };
    });
    if (sinInfo > 0) opts.push({ value: SIN_INFO, label: 'Sin información', count: sinInfo });
    opts.sort(byCountDesc);
    return opts;
  }
  function buildFilterOptions(people, generoMap) {
    var tipoCount = {}, generoCount = {}, contCount = {};
    TIPO_DOMINIO.forEach(function (t) { tipoCount[t] = 0; });
    GENERO_OPCIONES.forEach(function (o) { generoCount[o.value] = 0; });
    CONTINENTE_DOMINIO.forEach(function (c) { contCount[c] = 0; });
    people.forEach(function (p) {
      tipoCount[tipoFiltro(p.nombramiento)]++;
      generoCount[generoDe(p, generoMap)]++;
      var c = continenteDe(p.estado);
      if (c) contCount[c]++;
    });
    function fromCounts(counts, labels) {
      return Object.keys(counts).map(function (v) {
        return { value: v, label: labels ? labels[v] : v, count: counts[v] };
      }).sort(byCountDesc);
    }
    var generoLabels = {};
    GENERO_OPCIONES.forEach(function (o) { generoLabels[o.value] = o.label; });
    return {
      tipo: fromCounts(tipoCount),
      genero: fromCounts(generoCount, generoLabels),
      profesion: groupField(people, 'profesion'),
      universidad: groupField(people, 'universidad'),
      partido: groupField(people, 'partido'),
      continente: fromCounts(contCount)
    };
  }

  // ---------- Coincidencia (AND) ----------
  // filtros: { tipo, genero, profesion, universidad, partido, continente },
  // con '' (o ausente) = «Todos». Una persona cumple si pasa TODOS los
  // filtros activos. En profesión/universidad/partido el filtro es la
  // clave normalizada (o SIN_INFO para «Sin información»).
  function fieldMatches(value, filtro) {
    if (!filtro) return true;
    if (filtro === SIN_INFO) return esSinInfo(value);
    return normValor(value) === filtro;
  }
  function personMatches(p, filtros, generoMap) {
    if (!filtros) return true;
    if (filtros.tipo && tipoFiltro(p.nombramiento) !== filtros.tipo) return false;
    if (filtros.genero && generoDe(p, generoMap) !== filtros.genero) return false;
    if (filtros.profesion && !fieldMatches(p.profesion, filtros.profesion)) return false;
    if (filtros.universidad && !fieldMatches(p.universidad, filtros.universidad)) return false;
    if (filtros.partido && !fieldMatches(p.partido, filtros.partido)) return false;
    if (filtros.continente && continenteDe(p.estado) !== filtros.continente) return false;
    return true;
  }
  function filtrosActivos(filtros) {
    if (!filtros) return false;
    return !!(filtros.tipo || filtros.genero || filtros.profesion ||
      filtros.universidad || filtros.partido || filtros.continente);
  }
  // matchStats(people, filtros, generoMap, isoFor) ->
  //   { n, paises, isos }.
  //   n: personas que cumplen (incluye los 3 jefes de misión: ONU NY,
  //      ONU Ginebra y OEA). paises: países (ISO territorial) con >= 1
  //      coincidente; las misiones no cuentan como país. isos: mapa
  //      ISO -> true de esos países (para recolorMap()).
  //   isoFor: función (clave normalizada de estado) -> ISO string o null;
  //      si no se pasa, se usa root.isoDe si existe (módulo de mapeo).
  function matchStats(people, filtros, generoMap, isoFor) {
    var isoFn = isoFor || (typeof root.isoDe === 'function' ? root.isoDe : null);
    var n = 0;
    var isos = {};
    people.forEach(function (p) {
      if (!personMatches(p, filtros, generoMap)) return;
      n++;
      var iso = isoFn ? isoFn(normEstado(p.estado)) : null;
      if (iso) isos[iso] = true;
    });
    return { n: n, paises: Object.keys(isos).length, isos: isos };
  }

  // ---------- Auto-zoom por continente ----------
  // El zoom es un transform CSS sobre el <svg> (origen 0 0, px de la caja
  // del svg) y el svg usa preserveAspectRatio «meet» con viewBox 1000x500
  // (posible letterboxing). FÓRMULA de zoomFitFor(bbox, rectW, rectH):
  //   s  = min(rectW/1000, rectH/500)            (escala del «meet»)
  //   ox = (rectW - 1000*s)/2, oy = (rectH - 500*s)/2   (offsets del letterbox)
  //   Un punto viewBox (x, y) cae en (ox + x*s, oy + y*s) px de la caja.
  //   Al bbox se le aplica un margen del 5% por lado (recortado al
  //   viewBox), y se busca k tal que el bbox con margen encaje en el
  //   rectángulo: k = min(rectW/((x1-x0)*s), rectH/((y1-y0)*s), 8),
  //   con mínimo 1. El transform es translate(tx,ty) scale(k) con origen
  //   0 0, así que un punto viewBox (x,y) acaba en
  //   ((ox + x*s)*k + tx, (oy + y*s)*k + ty) px; para centrar el bbox:
  //   tx = rectW/2 - (ox + cx*s)*k, ty = rectH/2 - (oy + cy*s)*k,
  //   con (cx, cy) el centro del bbox con margen.
  // Devuelve { k, tx, ty }. «Todos los continentes» no usa esta función:
  // el cableado llama a zoomReset() (k=1, tx=ty=0).
  var VIEWBOX_W = 1000, VIEWBOX_H = 500;
  var ZOOM_MIN = 1, ZOOM_MAX = 8, BBOX_MARGIN = 0.05;
  function zoomFitFor(bbox, rectW, rectH) {
    var s = Math.min(rectW / VIEWBOX_W, rectH / VIEWBOX_H);
    var ox = (rectW - VIEWBOX_W * s) / 2;
    var oy = (rectH - VIEWBOX_H * s) / 2;
    var w = bbox.x1 - bbox.x0, h = bbox.y1 - bbox.y0;
    var mx = w * BBOX_MARGIN, my = h * BBOX_MARGIN;
    var x0 = Math.max(0, bbox.x0 - mx), y0 = Math.max(0, bbox.y0 - my);
    var x1 = Math.min(VIEWBOX_W, bbox.x1 + mx), y1 = Math.min(VIEWBOX_H, bbox.y1 + my);
    var k = Math.min(rectW / ((x1 - x0) * s), rectH / ((y1 - y0) * s), ZOOM_MAX);
    if (!isFinite(k) || k < ZOOM_MIN) k = ZOOM_MIN;
    var cx = (x0 + x1) / 2, cy = (y0 + y1) / 2;
    var tx = rectW / 2 - (ox + cx * s) * k;
    var ty = rectH / 2 - (oy + cy * s) * k;
    return { k: k, tx: tx, ty: ty };
  }

  var api = {
    CONTINENTE_DE_ESTADO: CONTINENTE_DE_ESTADO,
    CONTINENT_WINDOWS: CONTINENT_WINDOWS,
    CONTINENT_BBOX: CONTINENT_BBOX,
    VIEWBOX_W: VIEWBOX_W, VIEWBOX_H: VIEWBOX_H,
    ZOOM_MIN: ZOOM_MIN, ZOOM_MAX: ZOOM_MAX, BBOX_MARGIN: BBOX_MARGIN,
    SIN_INFO: SIN_INFO,
    TIPO_DOMINIO: TIPO_DOMINIO, GENERO_OPCIONES: GENERO_OPCIONES,
    CONTINENTE_DOMINIO: CONTINENTE_DOMINIO,
    normEstado: normEstado, tipoFiltro: tipoFiltro, generoDe: generoDe,
    continenteDe: continenteDe, esSinInfo: esSinInfo, normValor: normValor,
    displayValor: displayValor, buildFilterOptions: buildFilterOptions,
    personMatches: personMatches, filtrosActivos: filtrosActivos,
    matchStats: matchStats, zoomFitFor: zoomFitFor
  };
  root.MapaMundialFiltros = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis);


// ---------- Mapa mundial: integración (4 dic 2026, orden de Juan) ----------
// Ensambla: WorldMapGeom (geometría), ESTADO_ISO/clasificar/nombreEs
// (mapeo), MapaMundialFicha (fichas/chips/conteos) + puerta de visitante
// (copiada de js/embajadores.js; sitio «Mapa Mundial») + cableado propio:
// coloreado por representación, tooltip, clic en país/chip → vista de país,
// clic en cónsul → ficha modal, y navegación país ↔ persona.
(function () {
  'use strict';
  var $ = function (s) { return document.querySelector(s); };
  var F = window.MapaMundialFicha;
  var G = window.WorldMapGeom;
  // Tanda 3: filtros + auto-zoom (window.MapaMundialFiltros, módulo
  // filtros-mapa.js en este mismo archivo) y género derivado
  // (js/genero-embajadores.js, cargado antes que este archivo; si faltara,
  // GENERO queda {} y generoDe() clasifica todo «Sin clasificar»).
  var FLT = window.MapaMundialFiltros;
  var GENERO = window.GENERO_EMBAJADORES || {};

  // ---------- Membrete (igual que embajadores.js) ----------
  if (typeof LOGO_EMB !== 'undefined') {
    var fl = $('#footlogo');
    if (fl) fl.src = LOGO_EMB;
    var wm = $('#wm');
    if (wm) wm.src = (typeof LOGO_WM !== 'undefined' && LOGO_WM) ? LOGO_WM : LOGO_EMB;
  }

  // ---------- Puerta de acceso: registro con nombre y correo ----------
  // (Adaptado de js/embajadores.js; solo cambia el sitio a «Mapa Mundial».)
  function leerRegistro() {
    try {
      var v = localStorage.getItem('orgs_visitante') || '';
      if (!v) return null;
      if (v.charAt(0) === '{') { var o = JSON.parse(v); return { n: o.n || '', e: o.e || '' }; }
      return { n: v, e: '' };
    } catch (e) { return null; }
  }
  // Modo de verificación: las pruebas con ?verificacion=1 (o con el
  // registro «Verificación Prueba») no envían avisos por FormSubmit.
  function esVerificacion(nombre) {
    try {
      var q = new URLSearchParams(location.search);
      if (q.has('verificacion')) { sessionStorage.setItem('orgs_verificacion_v1', '1'); return true; }
      if (sessionStorage.getItem('orgs_verificacion_v1') === '1') return true;
    } catch (e) {}
    var n = String(nombre || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').trim().toLowerCase().replace(/\s+/g, ' ');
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
      }).catch(function () {});
    } catch (e) {}
  }
  // Avisa a Juan Pablo por correo (FormSubmit) cuando una persona ya
  // registrada vuelve a entrar. Asunto distinto al del registro, para que
  // el filtro de Gmail lo lleve a la etiqueta «Ingresos».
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
      }).catch(function () {});
    } catch (e) {}
  }
  (function gate() {
    var g = $('#gate'), inp = $('#gname'), eml = $('#gemail'), btn = $('#gbtn');
    if (!g || !inp || !btn) return;
    try {
      var reg = leerRegistro();
      if (!reg) {
        var av = JSON.parse(localStorage.getItem('orgs_visitas_v1') || '[]');
        for (var i = av.length - 1; i >= 0; i--) if (av[i] && av[i].nombre) { reg = { n: av[i].nombre, e: av[i].correo || '' }; break; }
        if (reg) localStorage.setItem('orgs_visitante', JSON.stringify(reg));
      }
      if (reg && reg.n) { reportarIngreso(reg.n, reg.e, 'Mapa Mundial'); return; }
    } catch (e) {}
    g.hidden = false;
    document.body.style.overflow = 'hidden';
    var correoOk = function (v) { return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v); };
    var chk = function () { btn.disabled = !(inp.value.trim().length >= 2 && (!eml || correoOk(eml.value.trim()))); };
    inp.addEventListener('input', chk);
    if (eml) eml.addEventListener('input', chk);
    chk();
    var go = function () {
      var nombre = inp.value.trim();
      var correo = eml ? eml.value.trim() : '';
      if (nombre.length < 2 || (eml && !correoOk(correo))) return;
      try { localStorage.setItem('orgs_visitante', JSON.stringify({ n: nombre, e: correo })); } catch (e) {}
      reportarRegistro(nombre, correo, 'Mapa Mundial');
      g.hidden = true;
      document.body.style.overflow = '';
    };
    btn.addEventListener('click', go);
    inp.addEventListener('keydown', function (e) { if (e.key === 'Enter') go(); });
    if (eml) eml.addEventListener('keydown', function (e) { if (e.key === 'Enter') go(); });
    setTimeout(function () { try { inp.focus(); } catch (e) {} }, 60);
  })();

  // ---------- Datos derivados: ISO -> estado ----------
  var ISO_TO_NORM = {};
  Object.keys(window.ESTADO_ISO).forEach(function (k) {
    var v = window.ESTADO_ISO[k];
    var code = (v == null) ? null : (typeof v === 'string' ? v : v.iso);
    if (code) ISO_TO_NORM[code] = k;
  });
  function claseDe(iso) {
    var n = ISO_TO_NORM[iso];
    if (!n) return '';
    var c = window.clasificar(n);
    if (c === 'embajada') return 'is-emb';
    if (c === 'solo-consulados') return 'is-con';
    return '';
  }
  function etiquetaDe(iso) {
    var n = ISO_TO_NORM[iso];
    if (!n) return '';
    var c = window.clasificar(n);
    if (c === 'embajada') return 'Embajada de Colombia';
    if (c === 'solo-consulados') return 'Consulados de Colombia';
    return '';
  }
  function nombreDe(iso) {
    var n = ISO_TO_NORM[iso];
    return n ? window.nombreEs(n) : '';
  }

  // ---------- Modal: vista de país y ficha de persona ----------
  var modal = $('#modal');
  var personView = $('#personView');
  var countryView = $('#countryView');
  var mbackCountry = $('#mbackCountry');
  var returnIso = null;

  function openModal() {
    modal.hidden = false;
    document.body.style.overflow = 'hidden';
  }
  function closeModal() {
    modal.hidden = true;
    document.body.style.overflow = '';
    returnIso = null;
  }
  function wireCards(root, fromIso) {
    root.querySelectorAll('.ver').forEach(function (b) {
      b.addEventListener('click', function (ev) {
        ev.stopPropagation();
        showPerson(b.dataset.key, fromIso);
      });
    });
    root.querySelectorAll('.row').forEach(function (r) {
      r.addEventListener('click', function () { showPerson(r.dataset.key, fromIso); });
    });
  }
  function showPerson(key, fromIso) {
    var people = F.buildPeople();
    var byKey = F.byKeyMap(people);
    var p = byKey[key];
    if (!p) return;
    var mava = $('#mava');
    if (p.foto) {
      mava.className = '';
      mava.innerHTML = '<img src="' + F.esc(p.foto) + '" alt="' + F.esc(p.nombre) + '">';
    } else {
      mava.className = 'phx';
      mava.innerHTML = '';
      mava.textContent = F.initials(p.nombre);
    }
    $('#mname').textContent = p.nombre;
    $('#mtitle').textContent = p.cargoLinea;
    $('#morg').textContent = p.tipoCorto + ((p.partido && p.partido !== '-') ? ' · ' + p.partido : '');
    $('#mfields').innerHTML = F.personFieldsHTML(p);
    returnIso = fromIso || null;
    mbackCountry.hidden = !returnIso;
    personView.hidden = false;
    countryView.hidden = true;
    openModal();
  }
  function showCountry(iso) {
    // Tanda 3: la vista de país muestra SOLO las personas que cumplen los
    // filtros activos (predicado personMatches); sin filtros, todas.
    var html = F.buildCountryView(iso, null, function (p) {
      return FLT.personMatches(p, currentFilters, GENERO);
    });
    if (!html) return;
    countryView.innerHTML = html;
    wireCards(countryView, iso);
    returnIso = null;
    mbackCountry.hidden = true;
    countryView.hidden = false;
    personView.hidden = true;
    openModal();
  }
  $('#mx').addEventListener('click', closeModal);
  $('#mback').addEventListener('click', closeModal);
  mbackCountry.addEventListener('click', function () {
    if (returnIso) showCountry(returnIso);
  });
  modal.addEventListener('click', function (e) { if (e.target === modal) closeModal(); });

  // ---------- Tooltip del mapa ----------
  var tip = $('#mmTip');
  function tipShow(iso, x, y) {
    var nombre = nombreDe(iso);
    if (!nombre) return;
    var et = etiquetaDe(iso);
    tip.innerHTML = '<b>' + F.esc(nombre) + '</b>' + (et ? '<span>' + F.esc(et) + '</span>' : '');
    tip.hidden = false;
    var w = tip.offsetWidth, h = tip.offsetHeight;
    var lx = x + 14, ty = y + 16;
    if (lx + w > window.innerWidth - 8) lx = x - w - 14;
    if (ty + h > window.innerHeight - 8) ty = y - h - 16;
    tip.style.left = Math.max(8, lx) + 'px';
    tip.style.top = Math.max(8, ty) + 'px';
  }
  function tipHide() { tip.hidden = true; }

  // ---------- Contenido estático: contador, buscador, fila aparte ----------
  // Tanda 2: los 68 chips desaparecen; en su lugar un buscador que filtra
  // los 68 países + las 3 misiones y muestra los resultados en desplegable.
  var paises = F.listCountries();
  $('#mmCount').textContent = paises.length;
  $('#mmCountLine').textContent = F.countsLine();
  var separateEl = $('#mmSeparate');
  separateEl.innerHTML = F.buildSeparateRow();
  wireCards(separateEl, null);

  // ---------- Panel de filtros + auto-zoom por continente (tanda 3) ----------
  // Seis <select> en <aside id="mmFilters"> (ver mapa-mundial.html). Las
  // opciones se generan desde buildPeople() + género + continente (nunca
  // hardcodeadas, salvo el dominio cerrado de tipoFiltro/género/continente,
  // que es el dominio del normalizador/tabla; los conteos siempre son
  // dinámicos). Semántica AND: una persona cumple si pasa los 6 filtros;
  // un país se resalta si tiene >= 1 coincidente; los demás se atenúan
  // (clase is-dim). SOLO el cambio del filtro de continente mueve el mapa
  // (auto-zoom); los demás filtros no tocan el zoom. «Limpiar filtros»
  // resetea los 6 selects y restaura el mapa (incluido el zoom, porque el
  // continente vuelve a «Todos»).
  var PEOPLE = F.buildPeople();
  var BY_KEY = F.byKeyMap(PEOPLE);
  var currentFilters = { tipo: '', genero: '', profesion: '', universidad: '', partido: '', continente: '' };
  var matchIsos = {};      // ISO -> true si el país tiene >= 1 coincidente
  var matchCount = 0;      // personas que cumplen (incluye los 3 jefes de misión)
  var matchCountries = 0;  // países con >= 1 coincidente
  var filtersActive = false;
  function isoForNormKey(nkey) {
    if (typeof window.isoDe === 'function') return window.isoDe(nkey);
    return null;
  }
  function recomputeMatches() {
    var st = FLT.matchStats(PEOPLE, currentFilters, GENERO, isoForNormKey);
    matchIsos = st.isos;
    matchCount = st.n;
    matchCountries = st.paises;
    filtersActive = FLT.filtrosActivos(currentFilters);
  }
  // Re-colorea el mapa en cada cambio de filtro: recorre los [data-iso] y
  // asigna is-emb/is-con según representación, más is-dim si el país no
  // tiene ningún coincidente (solo cuando hay filtros activos).
  function recolorMap() {
    document.querySelectorAll('#mmMap [data-iso]').forEach(function (el) {
      var iso = el.getAttribute('data-iso');
      el.classList.remove('is-emb', 'is-con', 'is-dim');
      var c = claseDe(iso);
      if (c) el.classList.add(c);
      if (filtersActive && !matchIsos[iso]) el.classList.add('is-dim');
    });
  }
  // Las tarjetas de la fila de misiones también se atenúan si su jefe no
  // cumple los filtros activos.
  function dimSeparateRow() {
    var sep = $('#mmSeparate');
    if (!sep) return;
    sep.querySelectorAll('.row').forEach(function (row) {
      var p = BY_KEY[row.getAttribute('data-key')];
      row.classList.toggle('is-dim', filtersActive && !(p && FLT.personMatches(p, currentFilters, GENERO)));
    });
  }
  function updateCountLine() {
    var line = $('#mmCountLine');
    if (!line) return;
    if (filtersActive) {
      line.textContent = matchCount + (matchCount === 1 ? ' persona' : ' personas') +
        ' en ' + matchCountries + (matchCountries === 1 ? ' país' : ' países');
    } else {
      line.textContent = F.countsLine();
    }
  }
  // Encaja el bbox de un continente (unidades del viewBox) en el viewport
  // del mapa. Si el mapa aún no se ha renderizado (zoomSvg nulo), el
  // estado queda guardado en `zoom` y zoomWire() lo aplica al montar el
  // svg, porque zoomApply() pinta el estado actual de `zoom`.
  function zoomFitTo(bbox) {
    if (!bbox || typeof zoom === 'undefined' || !zoom) return;
    var r = zoomRect();
    var f = FLT.zoomFitFor(bbox, r.width, r.height);
    zoom.k = f.k; zoom.tx = f.tx; zoom.ty = f.ty;
    zoomApply();
  }
  function applyFilters(changed) {
    // changed: id del <select> que cambió ('mmF-continente' o null).
    // Solo el cambio de continente dispara el auto-zoom.
    recomputeMatches();
    recolorMap();
    dimSeparateRow();
    updateCountLine();
    if (typeof searchInput !== 'undefined' && searchInput && searchInput.value) searchRender(searchInput.value);
    if (changed === 'mmF-continente') {
      if (currentFilters.continente) zoomFitTo(FLT.CONTINENT_BBOX[currentFilters.continente]);
      else zoomReset();
    }
  }
  function selectHTML(id, label, options) {
    var h = '<div class="mm-fgroup"><label for="' + id + '">' + F.esc(label) + '</label>' +
      '<select id="' + id + '">';
    h += '<option value="">Todos</option>';
    options.forEach(function (o) {
      h += '<option value="' + F.esc(o.value) + '">' + F.esc(o.label) + ' (' + o.count + ')</option>';
    });
    return h + '</select></div>';
  }
  function buildFiltersPanel() {
    var host = $('#mmFilters');
    if (!host || !FLT) return;
    var opts = FLT.buildFilterOptions(PEOPLE, GENERO);
    var h = '<details class="mm-fdetails" id="mmFDetails"><summary>Filtros</summary><div class="mm-fbody">';
    h += selectHTML('mmF-tipo', 'Tipo de nombramiento', opts.tipo);
    h += selectHTML('mmF-genero', 'Género', opts.genero);
    h += selectHTML('mmF-profesion', 'Profesión', opts.profesion);
    h += selectHTML('mmF-universidad', 'Universidad', opts.universidad);
    h += selectHTML('mmF-partido', 'Partido político', opts.partido);
    h += selectHTML('mmF-continente', 'Continente', opts.continente);
    h += '<button type="button" id="mmFClear">Limpiar filtros</button>';
    h += '</div></details>';
    host.innerHTML = h;
    // En móvil, plegado por defecto; en escritorio, abierto.
    var det = $('#mmFDetails');
    if (det) {
      var mobile = false;
      try {
        if (typeof window.matchMedia === 'function') mobile = window.matchMedia('(max-width: 700px)').matches;
        else if (typeof window.innerWidth === 'number') mobile = window.innerWidth <= 700;
      } catch (e) {}
      det.open = !mobile;
    }
    var fieldOf = { 'mmF-tipo': 'tipo', 'mmF-genero': 'genero', 'mmF-profesion': 'profesion', 'mmF-universidad': 'universidad', 'mmF-partido': 'partido', 'mmF-continente': 'continente' };
    Object.keys(fieldOf).forEach(function (id) {
      var sel = $('#' + id);
      if (!sel) return;
      sel.addEventListener('change', function () {
        currentFilters[fieldOf[id]] = sel.value || '';
        applyFilters(id);
      });
    });
    var clearBtn = $('#mmFClear');
    if (clearBtn) clearBtn.addEventListener('click', clearFilters);
  }
  function clearFilters() {
    currentFilters = { tipo: '', genero: '', profesion: '', universidad: '', partido: '', continente: '' };
    ['mmF-tipo', 'mmF-genero', 'mmF-profesion', 'mmF-universidad', 'mmF-partido', 'mmF-continente'].forEach(function (id) {
      var sel = $('#' + id);
      if (sel) sel.value = '';
    });
    // El continente vuelve a «Todos»: applyFilters dispara zoomReset().
    applyFilters('mmF-continente');
  }
  buildFiltersPanel();
  recomputeMatches();
  updateCountLine();

  function highlight(iso, on) {
    document.querySelectorAll('[data-iso="' + iso + '"]').forEach(function (el) {
      el.classList.toggle('hl', on);
    });
  }

  // ---------- Buscador (tanda 2) ----------
  // Filtra por nombre de país/misión (y por nombre del embajador/jefe),
  // sin distinguir mayúsculas ni tildes. Clic en un resultado: país ->
  // vista de país + resaltado en el mapa; misión -> su ficha modal.
  // Teclado: escribir, Enter abre el primer resultado, Escape cierra.
  var searchInput = $('#mmSearch');
  var searchResults = $('#mmSearchResults');
  var searchHits = [];
  function searchClose() {
    if (searchResults) { searchResults.hidden = true; searchResults.innerHTML = ''; }
    searchHits = [];
  }
  function searchOpen(hit) {
    searchClose();
    if (searchInput) searchInput.value = hit.label;
    if (hit.iso) { highlight(hit.iso, true); showCountry(hit.iso); }
    else if (hit.key) { showPerson(hit.key, null); }
  }
  function searchRender(q) {
    if (!searchInput || !searchResults) return;
    // Tanda 3: el buscador respeta los filtros activos. Un resultado de
    // país solo aparece si ese país tiene >= 1 coincidente; un resultado
    // de misión, solo si su jefe cumple los filtros.
    var hits = F.searchIndex(q).filter(function (h) {
      if (h.iso) return !!matchIsos[h.iso];
      if (h.key) { var p = BY_KEY[h.key]; return !!p && FLT.personMatches(p, currentFilters, GENERO); }
      return true;
    });
    searchHits = hits.slice(0, 10);
    if (!F.norm(q)) { searchClose(); return; }
    if (!searchHits.length) {
      searchResults.innerHTML = '<div class="mm-nores">Sin resultados para «' +
        F.esc(q) + '»</div>';
      searchResults.hidden = false;
      return;
    }
    searchResults.innerHTML = searchHits.map(function (h, i) {
      return '<button type="button" class="mm-result" data-idx="' + i + '">' +
        '<b>' + F.esc(h.label) + '</b>' +
        (h.sub ? '<span>' + F.esc(h.sub) + '</span>' : '') + '</button>';
    }).join('');
    searchResults.hidden = false;
    searchResults.querySelectorAll('.mm-result').forEach(function (b) {
      var hit = searchHits[+b.getAttribute('data-idx')];
      if (!hit) return;
      b.addEventListener('click', function () { searchOpen(hit); });
      if (hit.iso) {
        b.addEventListener('mouseenter', function () { highlight(hit.iso, true); });
        b.addEventListener('mouseleave', function () { highlight(hit.iso, false); });
      }
    });
  }
  if (searchInput) {
    searchInput.addEventListener('input', function () { searchRender(searchInput.value); });
    searchInput.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' && searchHits.length) { e.preventDefault(); searchOpen(searchHits[0]); }
      else if (e.key === 'Escape') { searchClose(); }
    });
    searchInput.addEventListener('focus', function () {
      if (searchInput.value) searchRender(searchInput.value);
    });
  }
  if (typeof document.addEventListener === 'function') {
    document.addEventListener('click', function (e) {
      var w = $('#mmSearchWrap');
      if (w && e.target !== w && !(w.contains && w.contains(e.target))) searchClose();
    });
  }

  // ---------- Zoom con la ruedita + arrastre (tanda 2, solo escritorio) ----------
  // Zoom centrado en el cursor (1x a 8x) con la rueda SOBRE el mapa; la
  // rueda fuera del mapa sigue desplazando la página (preventDefault solo
  // dentro del mapa). Al estar ampliado, arrastrar mueve el mapa (pan).
  // Implementación: transform CSS sobre el <svg> (origen 0 0, unidades px
  // de la caja del svg), no un <g>: así el resaltado y el tooltip, que
  // cuelgan de los paths, siguen funcionando sin cambios. Un clic tras
  // arrastrar más de 5 px NO abre la ficha (se distingue clic de arrastre).
  var ZOOM_MIN = 1, ZOOM_MAX = 8;
  var zoom = { k: 1, tx: 0, ty: 0 };
  var zoomSvg = null;
  var zoomDrag = null;   // {x, y, tx, ty} mientras se arrastra, o null
  var zoomMoved = false; // true si el último arrastre superó 5 px
  function zoomRect() {
    if (zoomSvg && typeof zoomSvg.getBoundingClientRect === 'function') {
      return zoomSvg.getBoundingClientRect();
    }
    return { left: 0, top: 0, width: 1000, height: 500 };
  }
  function zoomApply() {
    if (!zoomSvg) return;
    zoomSvg.style.transformOrigin = '0 0';
    zoomSvg.style.transform = 'translate(' + zoom.tx + 'px,' + zoom.ty + 'px) scale(' + zoom.k + ')';
  }
  function zoomReset() {
    zoom.k = 1; zoom.tx = 0; zoom.ty = 0;
    zoomApply();
  }
  function zoomAt(cx, cy, factor) {
    // (cx, cy): posición del cursor en px dentro de la caja del svg.
    var nk = Math.min(ZOOM_MAX, Math.max(ZOOM_MIN, zoom.k * factor));
    if (nk === zoom.k) return;
    zoom.tx = cx - (cx - zoom.tx) * (nk / zoom.k);
    zoom.ty = cy - (cy - zoom.ty) * (nk / zoom.k);
    zoom.k = nk;
    if (zoom.k === ZOOM_MIN) { zoom.tx = 0; zoom.ty = 0; }
    zoomApply();
  }
  function zoomWire(svg) {
    zoomSvg = svg;
    zoomApply();
    svg.addEventListener('wheel', function (e) {
      e.preventDefault();
      var r = zoomRect();
      zoomAt(e.clientX - r.left, e.clientY - r.top, Math.exp(-e.deltaY * 0.0012));
    }, { passive: false });
    svg.addEventListener('mousedown', function (e) {
      if (zoom.k === ZOOM_MIN) return;
      zoomDrag = { x: e.clientX, y: e.clientY, tx: zoom.tx, ty: zoom.ty };
      zoomMoved = false;
    });
    svg.addEventListener('mousemove', function (e) {
      if (!zoomDrag) return;
      var dx = e.clientX - zoomDrag.x, dy = e.clientY - zoomDrag.y;
      if (Math.abs(dx) > 5 || Math.abs(dy) > 5) zoomMoved = true;
      zoom.tx = zoomDrag.tx + dx;
      zoom.ty = zoomDrag.ty + dy;
      zoomApply();
    });
    var endDrag = function () { zoomDrag = null; };
    svg.addEventListener('mouseup', endDrag);
    svg.addEventListener('mouseleave', endDrag);
  }
  var zoomInBtn = $('#mmZoomIn'), zoomOutBtn = $('#mmZoomOut'), zoomResetBtn = $('#mmZoomReset');
  if (zoomInBtn) zoomInBtn.addEventListener('click', function () {
    var r = zoomRect(); zoomAt(r.width / 2, r.height / 2, 1.25);
  });
  if (zoomOutBtn) zoomOutBtn.addEventListener('click', function () {
    var r = zoomRect(); zoomAt(r.width / 2, r.height / 2, 0.8);
  });
  if (zoomResetBtn) zoomResetBtn.addEventListener('click', zoomReset);

  // ---------- Mapa ----------
  G.renderWorldMap('#mmMap', 'js/world-110m.json').then(function () {
    var svg = document.querySelector('#mmMap svg');
    if (svg) zoomWire(svg);
    document.querySelectorAll('#mmMap [data-iso]').forEach(function (el) {
      var iso = el.getAttribute('data-iso');
      el.addEventListener('mouseenter', function () { highlight(iso, true); });
      el.addEventListener('mouseleave', function () { highlight(iso, false); tipHide(); });
      el.addEventListener('mousemove', function (e) { tipShow(iso, e.clientX, e.clientY); });
      el.addEventListener('click', function () {
        if (zoomMoved) { zoomMoved = false; return; }
        tipHide(); showCountry(iso);
      });
    });
    // Coloreado inicial por representación + filtros activos (tanda 3):
    // recolorMap() asigna is-emb/is-con/is-dim; si el usuario cambió un
    // filtro antes de que el mapa terminara de cargar, se aplica aquí.
    recolorMap();
  }).catch(function (err) {
    var host = $('#mmMap');
    if (host) host.innerHTML = '<p class="mm-error">No se pudo cargar el mapa mundial. ' +
      'Inténtalo de nuevo más tarde.</p>';
    if (typeof console !== 'undefined' && console.error) console.error(err);
  });
})();


