// Importar invitados desde el Repositorio de perfiles (15 dic 2026, orden de Juan).
// Dos modos, según la página que lo carga:
//  1) Gestor de evento (<script data-evento="clave">): pone el botón corto
//     «📥 Importar invitados» junto a «Agregar invitado»; lleva al Repositorio
//     en modo selección (?importar=<clave>). Además sincroniza los agregados
//     del evento hacia la base común de invitados (ficha básica RSVP).
//  2) Repositorio (?importar=<clave>): panel de selección con buscador,
//     categorías, checkboxes y contador. Junta perfiles del Repositorio +
//     invitados antiguos de TODOS los eventos (base js/datos_*.js y agregados
//     de Firebase) + la base común sincronizada. Al confirmar, agrega los
//     seleccionados como agregados del evento destino en Firebase, sin
//     duplicar (por nombre normalizado o correo), y actualiza la base común.
// Privacidad: el correo solo se muestra con la sesión privada iniciada
// (todo_privado_v1) y NO se guarda en la base común pública; vive solo en el
// registro de agregado del evento destino, como ya ocurre en los gestores.
(function () {
  'use strict';
  var FB = 'https://asistencia-eventos-cc286-default-rtdb.firebaseio.com';
  var SYNC = FB + '/asistencia/hipopotamo/repositorio-invitados';
  var EVENTOS = {
    'protegiendo-americas': { nombre: 'Protegiendo las Américas', gestor: 'protegiendo-americas.html', datos: 'js/datos_protegiendo.js', varInv: 'PROT_INVITADOS', varSheets: 'PROT_SHEETS', grupoDef: 'sinid' },
    'hipopotamo-gestion': { nombre: 'Life After the Hippopotamus', gestor: 'hipopotamo-gestion.html', datos: 'js/datos_hipopotamo_gestion.js', varInv: 'PROT_INVITADOS', varSheets: 'PROT_SHEETS', grupoDef: '' },
    'musical-heritage': { nombre: "Colombia's Pacific Musical Heritage", gestor: 'musical-heritage-gestion.html', datos: 'js/datos_musical_heritage.js', varInv: 'MH_INVITADOS', varSheets: 'MH_SHEETS', grupoDef: 'general' },
    'clases-salsa': { nombre: 'Clases de Salsa (3 dic)', gestor: 'salsa.html', datos: 'js/datos_salsa.js', varInv: 'PROT_INVITADOS', varSheets: 'PROT_SHEETS', grupoDef: 'salsa' },
    'clases-salsa-10': { nombre: 'Clases de Salsa (10 dic)', gestor: 'salsa-10.html', datos: 'js/datos_salsa_10.js', varInv: 'PROT_INVITADOS', varSheets: 'PROT_SHEETS', grupoDef: 'salsa' }
  };
  var CATS = { ejecutivo: 'Poder Ejecutivo', legislativo: 'Poder Legislativo', judicial: 'Poder Judicial', centros: 'Centros de pensamiento', academia: 'Academia', embajada: 'Edificio Colombia', procolombia: 'ProColombia', consulado: 'Consulado', mincomercio: 'MinComercio', otros: 'Otros', eventos: 'Invitados de eventos (sin perfil)' };
  var norm = function (s) { return String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/\s+/g, ' ').trim(); };
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var slug = function (s) { return norm(s).replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 80) || 'sin-nombre'; };
  var priv = function () { try { return localStorage.getItem('todo_privado_v1') === '1'; } catch (e) { return false; } };
  var getJSON = function (url) { return fetch(url).then(function (r) { return r.ok ? r.json() : null; }).catch(function () { return null; }); };
  var putJSON = function (url, body) { return fetch(url, { method: 'PUT', body: JSON.stringify(body) }).then(function (r) { if (!r.ok) throw new Error('firebase ' + r.status); return r.json(); }); };
  var patchJSON = function (url, body) { return fetch(url, { method: 'PATCH', body: JSON.stringify(body) }).then(function (r) { if (!r.ok) throw new Error('firebase ' + r.status); return r.json(); }); };

  // Extrae un arreglo JSON `const NOMBRE = [ ... ];` del texto de un datos_*.js
  function extraerArreglo(texto, varName) {
    var i = texto.indexOf('const ' + varName);
    if (i < 0) return [];
    var ini = texto.indexOf('[', i);
    if (ini < 0) return [];
    var prof = 0, enStr = false, esc2 = false;
    for (var j = ini; j < texto.length; j++) {
      var c = texto[j];
      if (enStr) { if (esc2) esc2 = false; else if (c === '\\') esc2 = true; else if (c === '"') enStr = false; continue; }
      if (c === '"') enStr = true;
      else if (c === '[' || c === '{') prof++;
      else if (c === ']' || c === '}') { prof--; if (prof === 0) { try { return JSON.parse(texto.slice(ini, j + 1)); } catch (e) { return []; } } }
    }
    return [];
  }
  function nombreCompleto(g) { return [g.nom, g.ape].filter(Boolean).join(' ').trim() || g.nombre || ''; }
  function partirNombre(nombre, fn, ln) {
    if (fn || ln) return { nom: fn || '', ape: ln || '' };
    var p = String(nombre || '').trim().split(/\s+/).filter(Boolean);
    if (p.length <= 1) return { nom: p[0] || '', ape: '' };
    return { nom: p.slice(0, -1).join(' '), ape: p[p.length - 1] };
  }
  // Ficha básica RSVP para la base común: SIN correo ni teléfono (nodo público).
  function fichaSync(p, eventoClave) {
    var ev = {}; if (eventoClave) ev[eventoClave] = true;
    return { nombre: p.nombre, cargo: p.cargo || '', org: p.org || '', eventos: ev, perfil: p.perfil || null, tieneCorreo: !!p.mail, t: Date.now() };
  }
  // Sincroniza fichas que falten o cambien en la base común (PATCH por lotes).
  function sincronizar(personas) {
    return getJSON(SYNC + '.json').then(function (actual) {
      actual = actual || {};
      var cambios = {};
      personas.forEach(function (p) {
        if (!p.nombre) return;
        var k = slug(p.nombre);
        var prev = actual[k];
        var ficha = fichaSync(p, null);
        ficha.eventos = Object.assign({}, prev && prev.eventos, p.eventos || {});
        if (!prev || prev.nombre !== ficha.nombre || (prev.cargo || '') !== ficha.cargo || (prev.org || '') !== ficha.org ||
            JSON.stringify(prev.eventos || {}) !== JSON.stringify(ficha.eventos) || (prev.perfil || null) !== ficha.perfil) {
          cambios[k] = ficha;
        }
      });
      var claves = Object.keys(cambios);
      if (!claves.length) return 0;
      // PATCH en lotes de 200 para no mandar un cuerpo gigante.
      var cadena = Promise.resolve();
      for (var i = 0; i < claves.length; i += 200) {
        (function (lote) {
          cadena = cadena.then(function () {
            var body = {}; lote.forEach(function (k) { body[k] = cambios[k]; });
            return patchJSON(SYNC + '.json', body);
          });
        })(claves.slice(i, i + 200));
      }
      return cadena.then(function () { return claves.length; });
    }).catch(function () { return 0; });
  }

  // ---------- Modo gestor: botón + sincronización de agregados ----------
  function modoGestor(clave) {
    var ev = EVENTOS[clave];
    if (!ev) return;
    var btnAdd = document.getElementById('btnAdd');
    if (btnAdd && !document.getElementById('btnImportarInv')) {
      var a = document.createElement('a');
      a.id = 'btnImportarInv';
      a.className = 'btn sec';
      a.style.textDecoration = 'none';
      a.textContent = '📥 Importar invitados';
      a.title = 'Seleccionar personas del Repositorio de perfiles para este evento';
      var verif = /[?&]verificacion=1/.test(location.search) ? '&verificacion=1' : '';
      a.href = 'repositorio.html?importar=' + encodeURIComponent(clave) + verif;
      btnAdd.parentNode.insertBefore(a, btnAdd.nextSibling);
    }
    // Al abrir el gestor (y cada 60 s), los agregados nuevos del evento quedan
    // registrados en la base común con su ficha básica, aunque no tengan perfil.
    var syncAgregados = function () {
      getJSON(FB + '/asistencia/hipopotamo/' + clave + '/agregados.json').then(function (ag) {
        if (!ag) return;
        var personas = Object.keys(ag).map(function (k) {
          var g = ag[k] || {};
          var eventos = {}; eventos[clave] = true;
          return { nombre: nombreCompleto(g), cargo: g.cargo || '', org: g.org || '', mail: g.mail || '', eventos: eventos, perfil: g.perfil || null };
        }).filter(function (p) { return p.nombre; });
        if (personas.length) sincronizar(personas);
      });
    };
    syncAgregados();
    setInterval(syncAgregados, 60000);
  }

  // ---------- Modo Repositorio: panel de selección ----------
  function cargarInvitadosEventos() {
    var claves = Object.keys(EVENTOS);
    return Promise.all(claves.map(function (clave) {
      var ev = EVENTOS[clave];
      var baseP = fetch(ev.datos).then(function (r) { return r.ok ? r.text() : ''; }).then(function (t) {
        return extraerArreglo(t, ev.varInv).map(function (g) {
          return { nombre: nombreCompleto(g), pre: g.pre || '', sex: g.sex || '', cargo: g.cargo || '', ofi: g.ofi || '', org: g.org || '', tipo: g.tipo || '', mail: g.mail || '', evento: clave };
        });
      }).catch(function () { return []; });
      var agP = getJSON(FB + '/asistencia/hipopotamo/' + clave + '/agregados.json').then(function (ag) {
        if (!ag) return [];
        return Object.keys(ag).map(function (k) {
          var g = ag[k] || {};
          return { nombre: nombreCompleto(g), pre: g.pre || '', sex: g.sex || '', cargo: g.cargo || '', ofi: g.ofi || '', org: g.org || '', tipo: g.tipo || '', mail: g.mail || '', evento: clave, perfil: g.perfil || null };
        });
      });
      return Promise.all([baseP, agP]).then(function (r) { return r[0].concat(r[1]); });
    })).then(function (listas) { return [].concat.apply([], listas); });
  }


  // Exportación RSVP: calca el formato de descarga del gestor de invitados
  // (encabezados PROT_HEADERS + Sexo + Estado/Delegado/Acompañante, Arial 12,
  // encabezado negro centrado, columnas de 26.14, Sexo oculta).
  var RSVP_HEADS = ['Prefix\n(Mr., Mrs., Amb., Dr.)', 'Sexo', 'Name \n(Goes by, e.g. Juan Francisco + Special characters ñ, á, etc)', 'Last Name\n(Goes by, e.g. García Márquez or García + Special characters ñ, á, etc)', 'Job Title (Full description, e.g. Vice President and not VP)', 'Office ("Department or office at the organization")', 'Organization / Company ("Doing business as")', 'Organization Type (Private Sector, U.S. Government, Diplomatic Missions, Congress, Think Tank, NGO, Academia, Media)', 'E-mail address', 'Estado', 'Delegado / Reemplazo', 'Acompañante'];
  function filasRSVP(personasSel, conCorreo) {
    return personasSel.map(function (p) {
      var partes = partirNombre(p.nombre, p.fn, p.ln);
      return [p.pre || '', p.sex || '', partes.nom, partes.ape, p.cargo || '', p.ofi || p.dep || '', p.org || '', p.tipo || '', conCorreo ? (p.mail || '') : '', 'Pendiente', '', ''];
    });
  }
  function generarXlsxRSVP(personasSel, conCorreo, nombreHoja) {
    var xesc = function (x) { return String(x == null ? '' : x).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); };
    var colL = function (i) { var t = ''; i++; while (i > 0) { var m = (i - 1) % 26; t = String.fromCharCode(65 + m) + t; i = Math.floor((i - 1) / 26); } return t; };
    var cellXml = function (c, i, r, st) { return '<c r="' + colL(i) + r + '" t="inlineStr" s="' + st + '"><is><t xml:space="preserve">' + xesc(c) + '</t></is></c>'; };
    var rowXml = function (cells, r, st) { return '<row r="' + r + '"' + (r === 1 ? ' ht="94.5" customHeight="1"' : '') + '>' + cells.map(function (c, i) { return cellXml(c, i, r, st); }).join('') + '</row>'; };
    var colsXml = '<cols>' + RSVP_HEADS.map(function (h, i) { return '<col min="' + (i + 1) + '" max="' + (i + 1) + '" width="26.14" customWidth="1"' + (i === 1 ? ' hidden="1"' : '') + '/>'; }).join('') + '</cols>';
    var rows = filasRSVP(personasSel, conCorreo);
    var sheetXml = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><sheetViews><sheetView showGridLines="0" workbookViewId="0"><selection activeCell="A1" sqref="A1"/></sheetView></sheetViews>' + colsXml + '<sheetData>' + rowXml(RSVP_HEADS, 1, 2) + rows.map(function (r, i) { return rowXml(r, i + 2, 1); }).join('') + '</sheetData></worksheet>';
    var styles = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><styleSheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><fonts count="2"><font><name val="Arial"/><sz val="12"/><color rgb="FF000000"/></font><font><name val="Arial"/><sz val="12"/><b/><color rgb="FFFFFFFF"/></font></fonts><fills count="3"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill><fill><patternFill patternType="solid"><fgColor rgb="FF000000"/><bgColor rgb="FF000000"/></patternFill></fill></fills><borders count="2"><border><left/><right/><top/><bottom/><diagonal/></border><border><left style="thin"><color auto="1"/></left><right style="thin"><color auto="1"/></right><top style="thin"><color auto="1"/></top><bottom style="thin"><color auto="1"/></bottom><diagonal/></border></borders><cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs><cellXfs count="3"><xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0" applyAlignment="1"><alignment wrapText="1" vertical="top"/></xf><xf numFmtId="0" fontId="0" fillId="0" borderId="1" xfId="0" applyAlignment="1" applyBorder="1"><alignment wrapText="1" vertical="top"/></xf><xf numFmtId="0" fontId="1" fillId="2" borderId="1" xfId="0" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment wrapText="1" vertical="center" horizontal="center"/></xf></cellXfs><cellStyles count="1"><cellStyle name="Normal" xfId="0" builtinId="0"/></cellStyles></styleSheet>';
    var hoja = String(nombreHoja || 'RSVP').replace(/[\\/?*\[\]:]/g, ' ').slice(0, 31) || 'RSVP';
    var z = new JSZip();
    z.file('[Content_Types].xml', '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/><Override PartName="/xl/worksheets/sheet1.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/><Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/></Types>');
    z.file('_rels/.rels', '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/></Relationships>');
    z.file('xl/workbook.xml', '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"><sheets><sheet name="' + xesc(hoja) + '" sheetId="1" r:id="rId1"/></sheets></workbook>');
    z.file('xl/_rels/workbook.xml.rels', '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet1.xml"/><Relationship Id="rId2" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/></Relationships>');
    z.file('xl/styles.xml', styles);
    z.file('xl/worksheets/sheet1.xml', sheetXml);
    return z.generateAsync({ type: 'blob', mimeType: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' });
  }

  function modoRepositorio(clave) {
    var ev = EVENTOS[clave];
    if (!ev) return;
    var css = document.createElement('style');
    css.textContent =
      '.impinv-fondo{position:fixed;inset:0;background:rgba(10,29,56,.55);z-index:9999;display:flex;align-items:flex-start;justify-content:center;overflow:auto;padding:16px;box-sizing:border-box}' +
      '.impinv-x{position:absolute;top:10px;right:12px;width:32px;height:32px;border:0;border-radius:50%;background:#e8edf5;color:#14213d;font-size:17px;font-weight:700;cursor:pointer;line-height:1}' +
      '.impinv-x:hover{background:#d7deea}' +
      '.impinv-caja{position:relative;background:#fff;color:#14213d;border-radius:14px;max-width:860px;width:100%;padding:18px;box-sizing:border-box;font-family:inherit}' +
      '.impinv-caja h2{margin:0 0 4px;font-size:20px}.impinv-sub{margin:0 0 12px;color:#445;font-size:14px}' +
      '.impinv-tools{display:flex;gap:8px;flex-wrap:wrap;margin-bottom:10px}' +
      '.impinv-tools input[type=search]{flex:1;min-width:200px;padding:9px;border:1px solid #b9c4d6;border-radius:8px}' +
      '.impinv-tools select{padding:9px;border:1px solid #b9c4d6;border-radius:8px;background:#fff;color:#14213d}' +
      '.impinv-all{display:flex;gap:10px;align-items:center;padding:9px 12px;border:1px solid #d7deea;border-bottom:0;border-radius:10px 10px 0 0;background:#f4f7fc;cursor:pointer;font-weight:700}' +
      '.impinv-all input{width:17px;height:17px;flex:none}' +
      '.impinv-all span{font-size:13px;color:#445;font-weight:400}' +
      '.impinv-lista{max-height:52vh;overflow:auto;border:1px solid #d7deea;border-radius:0 0 10px 10px}' +
      '.impinv-row{display:flex;gap:10px;align-items:flex-start;padding:9px 12px;border-bottom:1px solid #edf1f7;cursor:pointer}' +
      '.impinv-row:hover{background:#f4f7fc}.impinv-row input{margin-top:3px;width:17px;height:17px;flex:none}' +
      '.impinv-nom{font-weight:700}.impinv-det{font-size:13px;color:#445}.impinv-badge{display:inline-block;font-size:11px;font-weight:700;border-radius:20px;padding:1px 8px;margin-left:6px;background:#e3ecfb;color:#0a3d91}' +
      '.impinv-badge.ya{background:#e6f4ea;color:#137333}.impinv-badge.ficha{background:#fef3c7;color:#92400e}' +
      '.impinv-pie{display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin-top:12px}' +
      '.impinv-btn{background:#0a3d91;color:#fff;border:0;border-radius:8px;padding:10px 16px;font-weight:700;cursor:pointer}' +
      '.impinv-btn.sec{background:#e8edf5;color:#14213d}.impinv-btn:disabled{opacity:.45;cursor:default}' +
      '.impinv-msg{font-size:14px;margin-top:8px}';
    document.head.appendChild(css);
    var fondo = document.createElement('div');
    fondo.className = 'impinv-fondo';
    fondo.innerHTML = '<div class="impinv-caja" role="dialog" aria-label="Importar invitados">' +
      '<button class="impinv-x" id="impinvX" title="Volver al gestor de invitados" aria-label="Volver al gestor de invitados">✕</button>' +
      '<h2>📥 Importar invitados</h2>' +
      '<p class="impinv-sub">Selecciona personas del Repositorio de perfiles y de eventos anteriores para agregarlas a <b>' + esc(ev.nombre) + '</b>. Quien ya esté en el evento sale marcado y no se duplica.</p>' +
      '<div class="impinv-tools"><input type="search" id="impinvQ" placeholder="Buscar por nombre, cargo u organización…" autocomplete="off">' +
      '<select id="impinvCat"><option value="">Todas las categorías</option></select>' +
      '<select id="impinvOrg" disabled><option value="">Organización (elige categoría)</option></select>' +
      '<select id="impinvDep" disabled><option value="">Dependencia (elige organización)</option></select>' +
      '<select id="impinvGrupo" title="Grupo del evento destino"></select></div>' +
      '<label class="impinv-all"><input type="checkbox" id="impinvAll"> Seleccionar todos <span id="impinvAllInfo"></span></label>' +
      '<div class="impinv-lista" id="impinvLista"><p style="padding:14px">Cargando personas…</p></div>' +
      '<div class="impinv-pie"><button class="impinv-btn" id="impinvOk" disabled>Agregar 0 al evento</button>' +
      '<button class="impinv-btn sec" id="impinvRsvp" disabled>Descargar RSVP</button>' +
      '<a class="impinv-btn sec" style="text-decoration:none" href="' + esc(ev.gestor) + '">← Volver al gestor</a>' +
      '<span id="impinvCount" style="font-size:14px"></span></div>' +
      '<p class="impinv-msg" id="impinvMsg"></p></div>';
    document.body.appendChild(fondo);
    fondo.addEventListener('click', function (e) { if (e.target === fondo) location.href = 'repositorio.html'; });
    var $ = function (id) { return document.getElementById(id); };
    $('impinvX').addEventListener('click', function () { location.href = ev.gestor; });
    var personas = [], seleccion = {}, yaEnEvento = {};
    var esPriv = priv();

    Promise.all([cargarInvitadosEventos(), getJSON(SYNC + '.json')]).then(function (res) {
      var invitados = res[0], sync = res[1] || {};
      var porClave = {};
      var agregar = function (p) {
        var k = norm(p.nombre);
        if (!k) return null;
        if (!porClave[k]) { porClave[k] = p; personas.push(p); }
        var ex = porClave[k];
        ['cargo', 'org', 'dep', 'mail', 'pre', 'sex', 'ofi', 'tipo', 'perfil', 'foto'].forEach(function (f) { if (!ex[f] && p[f]) ex[f] = p[f]; });
        ex.eventos = Object.assign({}, ex.eventos, p.eventos || {});
        return ex;
      };
      // 1) Perfiles del Repositorio (PEOPLE expuesto por repositorio.js)
      (window.__PEOPLE || []).forEach(function (p) {
        if (!p.visible || !p.name) return;
        agregar({ nombre: p.name, fn: p.fn || '', ln: p.ln || '', cargo: p.title || '', org: p.org || '', dep: (String(p.key).indexOf('ej|') === 0 && p.dep && p.dep.indexOf(' — ') > 0) ? p.dep.split(' — ').slice(1).join(' — ') : (p.dep || ''), ord: (p.ord == null ? 999 : p.ord), cat: p.cat || 'otros', perfil: p.key, foto: p.photo || '', conTexto: !!(p.es || p.en), eventos: {} });
      });
      // 2) Invitados antiguos y nuevos de todos los eventos
      invitados.forEach(function (g) {
        if (!g.nombre) return;
        var eventos = {}; eventos[g.evento] = true;
        agregar({ nombre: g.nombre, pre: g.pre, sex: g.sex, cargo: g.cargo, ofi: g.ofi, org: g.org, tipo: g.tipo, mail: g.mail, cat: 'eventos', perfil: g.perfil || null, eventos: eventos });
        if (g.evento === clave) yaEnEvento[norm(g.nombre)] = true;
        if (g.evento === clave && g.mail) yaEnEvento['mail:' + norm(g.mail)] = true;
      });
      // 3) Base común sincronizada (fichas RSVP sin perfil público)
      Object.keys(sync).forEach(function (k) {
        var s = sync[k] || {};
        if (!s.nombre) return;
        agregar({ nombre: s.nombre, cargo: s.cargo || '', org: s.org || '', cat: 'eventos', perfil: s.perfil || null, eventos: s.eventos || {} });
      });
      personas.forEach(function (p, i) { p._idx = i; if (p.ord == null) p.ord = 999; });
      personas.sort(function (a, b) { return (a.ord - b.ord) || (a._idx - b._idx); });
      // Categorías presentes
      var cats = {};
      personas.forEach(function (p) { cats[p.cat || 'otros'] = (cats[p.cat || 'otros'] || 0) + 1; });
      Object.keys(CATS).forEach(function (c) {
        if (!cats[c]) return;
        var o = document.createElement('option'); o.value = c; o.textContent = CATS[c] + ' (' + cats[c] + ')'; $('impinvCat').appendChild(o);
      });
      // Grupos del evento destino desde su datos_*.js
      fetch(ev.datos).then(function (r) { return r.ok ? r.text() : ''; }).then(function (t) {
        var sheets = extraerArreglo(t, ev.varSheets);
        var sel = $('impinvGrupo');
        if (!sheets.length) sheets = [{ key: ev.grupoDef || 'general', name: 'Lista general' }];
        sheets.forEach(function (s) {
          var o = document.createElement('option'); o.value = s.key; o.textContent = 'Agregar al grupo: ' + (s.name || s.key); sel.appendChild(o);
        });
        if (ev.grupoDef && sheets.some(function (s) { return s.key === ev.grupoDef; })) sel.value = ev.grupoDef;
      }).catch(function () {});
      // Sincronización: todo invitado de eventos queda en la base común.
      poblarOrgs();
      sincronizar(personas.filter(function (p) { return p.eventos && Object.keys(p.eventos).length; }));
      render();
    }).catch(function () {
      $('impinvLista').innerHTML = '<p style="padding:14px">No se pudo cargar la lista. Revisa la conexión y recarga.</p>';
    });

    function filtradas() {
      var q = norm($('impinvQ').value), cat = $('impinvCat').value, org = $('impinvOrg').value, dep = $('impinvDep').value;
      return personas.filter(function (p) {
        if (cat && (p.cat || 'otros') !== cat) return false;
        if (org && (p.org || '') !== org) return false;
        if (dep && (p.dep || p.ofi || '') !== dep) return false;
        if (q && norm(p.nombre + ' ' + (p.cargo || '') + ' ' + (p.org || '')).indexOf(q) < 0) return false;
        return true;
      });
    }
    function esYa(p) { return !!yaEnEvento[norm(p.nombre)] || (p.mail && yaEnEvento['mail:' + norm(p.mail)]); }
    function render() {
      var vis = filtradas().slice(0, 400);
      $('impinvLista').innerHTML = vis.map(function (p) {
        var k = norm(p.nombre);
        var ya = esYa(p);
        var evs = Object.keys(p.eventos || {}).map(function (e) { return (EVENTOS[e] || {}).nombre || e; }).join(' · ');
        var badge = ya ? '<span class="impinv-badge ya">Ya está en el evento</span>'
          : (p.perfil ? '<span class="impinv-badge">' + (p.conTexto ? 'Perfil' : 'Ficha en Repositorio') + '</span>' : '<span class="impinv-badge ficha">Ficha básica RSVP</span>');
        var det = [p.cargo, p.org].filter(Boolean).join(' — ');
        if (evs) det += (det ? ' · ' : '') + 'Eventos: ' + evs;
        if (esPriv && p.mail) det += (det ? ' · ' : '') + p.mail;
        return '<label class="impinv-row"><input type="checkbox" data-k="' + esc(k) + '"' + (seleccion[k] ? ' checked' : '') + (ya ? ' disabled' : '') + '>' +
          '<span><span class="impinv-nom">' + esc(p.nombre) + '</span>' + badge +
          (det ? '<div class="impinv-det">' + esc(det) + '</div>' : '') + '</span></label>';
      }).join('') || '<p style="padding:14px">Sin resultados.</p>';
      Array.prototype.forEach.call($('impinvLista').querySelectorAll('input[type=checkbox]'), function (cb) {
        cb.addEventListener('change', function () {
          if (cb.checked) seleccion[cb.dataset.k] = true; else delete seleccion[cb.dataset.k];
          pintarContador();
        });
      });
      pintarContador();
    }
    function pintarContador() {
      var elegibles = filtradas().filter(function (p) { return !esYa(p); });
      var selVis = elegibles.filter(function (p) { return seleccion[norm(p.nombre)]; }).length;
      var all = $('impinvAll');
      all.checked = elegibles.length > 0 && selVis === elegibles.length;
      all.indeterminate = selVis > 0 && selVis < elegibles.length;
      all.disabled = !elegibles.length;
      var catSel = $('impinvCat');
      var donde = [catSel.value ? catSel.options[catSel.selectedIndex].textContent.replace(/ \(\d+\)$/, '') : 'todas las categorías', $('impinvOrg').value, $('impinvDep').value].filter(Boolean).join(' → ');
      $('impinvAllInfo').textContent = elegibles.length ? '(' + selVis + ' de ' + elegibles.length + ' en ' + donde + ($('impinvQ').value ? ', según la búsqueda' : '') + ')' : '(sin personas seleccionables en este filtro)';
      var n = Object.keys(seleccion).length;
      $('impinvOk').disabled = !n;
      $('impinvRsvp').disabled = !n;
      $('impinvOk').textContent = 'Agregar ' + n + ' al evento';
      $('impinvCount').textContent = n ? n + ' seleccionado(s)' : '';
    }
    $('impinvAll').addEventListener('change', function () {
      var marcar = this.checked;
      filtradas().forEach(function (p) {
        if (esYa(p)) return;
        if (marcar) seleccion[norm(p.nombre)] = true; else delete seleccion[norm(p.nombre)];
      });
      render();
    });
    $('impinvQ').addEventListener('input', render);
    function poblar(sel, valores, placeholder) {
      var actual = sel.value;
      sel.innerHTML = '<option value="">' + placeholder + '</option>';
      valores.forEach(function (v) {
        var o = document.createElement('option'); o.value = v.nombre; o.textContent = v.nombre + ' (' + v.n + ')'; sel.appendChild(o);
      });
      sel.disabled = !valores.length;
      if (valores.some(function (v) { return v.nombre === actual; })) sel.value = actual;
    }
    function niveles(campo, filtro) {
      var orden = [], conteo = {};
      personas.forEach(function (p) {
        if (!filtro(p)) return;
        var v = p[campo] || (campo === 'dep' ? p.ofi : '') || '';
        if (!v) return;
        if (!conteo[v]) { conteo[v] = 0; orden.push(v); }
        conteo[v]++;
      });
      return orden.map(function (v) { return { nombre: v, n: conteo[v] }; });
    }
    function poblarOrgs() {
      var cat = $('impinvCat').value;
      poblar($('impinvOrg'), cat ? niveles('org', function (p) { return (p.cat || 'otros') === cat; }) : [], cat ? 'Todas las organizaciones' : 'Organización (elige categoría)');
      poblarDeps();
    }
    function poblarDeps() {
      var cat = $('impinvCat').value, org = $('impinvOrg').value;
      poblar($('impinvDep'), org ? niveles('dep', function (p) { return (p.cat || 'otros') === cat && (p.org || '') === org; }) : [], org ? 'Todas las dependencias' : 'Dependencia (elige organización)');
    }
    $('impinvCat').addEventListener('change', function () { $('impinvOrg').value = ''; $('impinvDep').value = ''; poblarOrgs(); render(); });
    $('impinvOrg').addEventListener('change', function () { $('impinvDep').value = ''; poblarDeps(); render(); });
    $('impinvDep').addEventListener('change', render);
    $('impinvRsvp').addEventListener('click', function () {
      var elegidas = personas.filter(function (p) { return seleccion[norm(p.nombre)]; });
      if (!elegidas.length) return;
      var grupoSel = $('impinvGrupo');
      var grupoNombre = grupoSel.selectedIndex >= 0 ? grupoSel.options[grupoSel.selectedIndex].textContent.replace(/^Agregar al grupo: /, '') : 'RSVP';
      generarXlsxRSVP(elegidas, esPriv, grupoNombre).then(function (blob) {
        var now = new Date(), p2 = function (n) { return String(n).padStart(2, '0'); };
        var a = document.createElement('a');
        a.href = URL.createObjectURL(blob);
        a.download = 'RSVP_' + slug(ev.nombre) + '_V' + p2(now.getDate()) + '.' + p2(now.getMonth() + 1) + '.' + p2(now.getFullYear() % 100) + '.xlsx';
        document.body.appendChild(a); a.click();
        setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 4000);
        $('impinvMsg').textContent = 'RSVP descargado con ' + elegidas.length + ' seleccionado(s), en el formato del gestor' + (esPriv ? ' (con correo, sesión privada activa).' : ' (sin correo: inicia la sesión privada para incluirlo).');
      }).catch(function () { $('impinvMsg').textContent = 'No se pudo generar el RSVP.'; });
    });
    $('impinvOk').addEventListener('click', function () {
      var elegidas = personas.filter(function (p) { return seleccion[norm(p.nombre)]; });
      if (!elegidas.length) return;
      $('impinvOk').disabled = true;
      $('impinvMsg').textContent = 'Agregando ' + elegidas.length + ' invitado(s) a ' + ev.nombre + '…';
      var grupo = $('impinvGrupo').value || ev.grupoDef || 'general';
      var base = FB + '/asistencia/hipopotamo/' + clave + '/agregados';
      // Re-verifica agregados actuales para no duplicar si otro dispositivo agregó.
      getJSON(base + '.json').then(function (ag) {
        var existentes = {};
        Object.keys(ag || {}).forEach(function (k) {
          var g = ag[k] || {};
          existentes[norm(nombreCompleto(g))] = true;
          if (g.mail) existentes['mail:' + norm(g.mail)] = true;
        });
        var nuevas = elegidas.filter(function (p) {
          return !yaEnEvento[norm(p.nombre)] && !existentes[norm(p.nombre)] && !(p.mail && existentes['mail:' + norm(p.mail)]);
        });
        var cadena = Promise.resolve(), agregadas = 0;
        nuevas.forEach(function (p, i) {
          cadena = cadena.then(function () {
            var partes = partirNombre(p.nombre, p.fn, p.ln);
            var id = 'imp' + Date.now().toString(36) + i;
            var rec = { g: grupo, pre: p.pre || '', sex: p.sex || '', nom: partes.nom, ape: partes.ape, cargo: p.cargo || '', ofi: p.ofi || '', org: p.org || '', tipo: p.tipo || '', mail: p.mail || '', t: Date.now(), origen: 'repositorio' };
            if (p.perfil) rec.perfil = p.perfil;
            return putJSON(base + '/' + id + '.json', rec).then(function () { agregadas++; });
          });
        });
        return cadena.then(function () {
          var eventos = {}; eventos[clave] = true;
          return sincronizar(nuevas.map(function (p) {
            return { nombre: p.nombre, cargo: p.cargo || '', org: p.org || '', mail: p.mail || '', perfil: p.perfil || null, eventos: Object.assign({}, p.eventos, eventos) };
          })).then(function () { return { agregadas: agregadas, omitidas: elegidas.length - nuevas.length }; });
        });
      }).then(function (r) {
        $('impinvMsg').innerHTML = '✅ Se agregaron <b>' + r.agregadas + '</b> invitado(s) a ' + esc(ev.nombre) +
          (r.omitidas ? ' (' + r.omitidas + ' ya estaban, no se duplicaron)' : '') +
          '. <a href="' + esc(ev.gestor) + '">Volver al gestor →</a>';
        seleccion = {};
        elegidas.forEach(function (p) { yaEnEvento[norm(p.nombre)] = true; });
        render();
      }).catch(function () {
        $('impinvMsg').textContent = 'No se pudo agregar. Revisa la conexión e inténtalo de nuevo.';
        pintarContador();
      });
    });
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { extraerArreglo: extraerArreglo, partirNombre: partirNombre, slug: slug, norm: norm, EVENTOS: EVENTOS, RSVP_HEADS: RSVP_HEADS, filasRSVP: filasRSVP, generarXlsxRSVP: generarXlsxRSVP };
    return;
  }
  var script = document.currentScript;
  var claveGestor = script && script.getAttribute('data-evento');
  var params = new URLSearchParams(location.search);
  if (claveGestor) modoGestor(claveGestor);
  else if (params.get('importar')) modoRepositorio(params.get('importar'));
})();
