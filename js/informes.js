// Informes en seguridad, defensa y drogas (23 nov 2026, orden de Juan).
// Dos bloques (Cumulative Indicators / Fact Sheets) que se despliegan y
// se pliegan al repetir el clic, igual que el mes seleccionado en Fact
// Sheets. Botón de idioma: cambia TODA la sección entre español e
// inglés (datos ES en FS_OCT, EN en FS_OCT_EN, js/datos_informes.js).
(function () {
  const $ = s => document.querySelector(s);
  const PH = window.FS_PHOTOS_OCT || [];

  // ---------- Idioma ----------
  let lang = 'es';
  try {
    const saved = localStorage.getItem('todo_lang') || localStorage.getItem('informes_lang');
    lang = saved === 'en' ? 'en' : 'es';
  } catch (e) {}
  const L = () => lang === 'en' ? window.FS_OCT_EN : window.FS_OCT;
  const LS = () => lang === 'en' ? window.FS_SEP_EN : window.FS_SEP;
  const T = {
    pgTitle: { es: 'Informes en seguridad, defensa y drogas', en: 'Reports on Security, Defense and Drugs' },
    pgEmb: { es: 'Embajada de Colombia en Estados Unidos', en: 'Embassy of Colombia in the United States' },
    subtitle: { es: 'Seguridad · Defensa · Drogas', en: 'Security · Defense · Drugs' },
    homeBtn: { es: '← Menú principal', en: '← Main menu' },
    tabCumS: { es: 'Indicadores acumulados de la cooperación contra los cárteles · Deshabilitado temporalmente', en: 'Cumulative indicators of counter-cartel cooperation · Temporarily disabled' },
    tabFsS: { es: 'Síntesis mensual interactiva, mes a mes', en: 'Interactive monthly synthesis, month by month' },
    cumIntro: {
      es: 'Indicadores acumulados a partir de los fact sheets mensuales de la Embajada. Por ahora incluyen <b>octubre de 2026</b>, el primer fact sheet cargado; septiembre y noviembre se sumarán en cuanto se carguen sus documentos, y el acumulado se actualizará solo.',
      en: 'Cumulative indicators drawn from the Embassy\u2019s monthly fact sheets. For now they cover <b>October 2026</b>, the first fact sheet uploaded; September and November will be added as soon as their documents are uploaded, and the cumulative totals will update automatically.'
    },
    cumH1: { es: 'Operaciones contra organizaciones criminales, por organización', en: 'Operations against criminal organizations, by organization' },
    cumS1: { es: 'Detalle sintetizado del fact sheet de octubre · Total: 38 operaciones', en: 'Synthesized detail from the October fact sheet · Total: 38 operations' },
    cumH2: { es: 'Interdicción e incautación, por tipo de operación', en: 'Interdiction and seizures, by type of operation' },
    cumS2: { es: 'Detalle sintetizado del fact sheet de octubre', en: 'Synthesized detail from the October fact sheet' },
    cumNote: {
      es: 'La operación destacada del periodo es <b>JOTAM</b> (7 oct): acción multinacional en los principales aeropuertos del país con España, Estados Unidos, Canadá y Panamá — 103 casos detectados, 32 arrestos, 4,9 t de cocaína y 96,7 kg de marihuana incautados.',
      en: 'The highlight operation of the period is <b>JOTAM</b> (Oct 7): a multinational action at the country\u2019s main airports with Spain, the United States, Canada and Panama — 103 cases detected, 32 arrests, 4.9 t of cocaine and 96.7 kg of marijuana seized.'
    },
    fsIntro: {
      es: 'Elige un mes para desplegar la síntesis interactiva de su fact sheet: cada subtítulo se expande con las operaciones, las cifras y las fotografías del documento.',
      en: 'Choose a month to open the interactive synthesis of its fact sheet: each heading expands with the operations, figures and photographs from the document.'
    },
    mSep: { es: 'Septiembre', en: 'September' },
    mOct: { es: 'Octubre', en: 'October' },
    mNov: { es: 'Noviembre', en: 'November' },
    mSepS: { es: 'Fact sheet disponible · V: 10.8.26', en: 'Fact sheet available · V: 10.8.26' },
    mOctS: { es: 'Fact sheet disponible · V: 03.12.26', en: 'Fact sheet available · V: 12.3.26' },
    mNovS: { es: 'Fact sheet pendiente de carga', en: 'Fact sheet pending upload' },
    mDec: { es: 'Diciembre', en: 'December' },
    mDecS: { es: 'Próximamente', en: 'Coming soon' },
    prevBtnT: { es: 'Meses anteriores', en: 'Previous months' },
    sepH: { es: 'Septiembre de 2026', en: 'September 2026' },
    sepP: {
      es: 'El fact sheet de septiembre aún no ha sido cargado en esta sección. En cuanto se reciba el documento, aquí se desplegará su síntesis interactiva con el mismo formato de octubre.',
      en: 'The September fact sheet has not been uploaded to this section yet. Once the document is received, its interactive synthesis will appear here in the same format as October.'
    },
    novH: { es: 'Noviembre de 2026', en: 'November 2026' },
    novP: {
      es: 'El fact sheet de noviembre aún no ha sido cargado en esta sección. Se publicará al cierre del mes, con el mismo formato interactivo de octubre.',
      en: 'The November fact sheet has not been uploaded to this section yet. It will be published at the end of the month, in the same interactive format as October.'
    },
    decH: { es: 'Diciembre de 2026', en: 'December 2026' },
    decP: {
      es: 'El fact sheet de diciembre aún no ha sido cargado en esta sección. Se publicará al cierre del mes, con el mismo formato interactivo de octubre.',
      en: 'The December fact sheet has not been uploaded to this section yet. It will be published at the end of the month, in the same interactive format as October.'
    }
  };
  const TXT = {
    periodo: { es: 'Periodo', en: 'Reporting period' },
    verDl: { es: 'Ver / Descargar ▾', en: 'View / Download ▾' },
    prox: { es: 'próximamente', en: 'coming soon' },
    a3cSec: { es: 'Coalición multinacional', en: 'Multinational Coalition' },
    a3cBadge: { es: '19 países', en: '19 countries' },
    a3cMapT: { es: 'Países miembros del Escudo de las Américas', en: 'Member countries of the Shield of the Americas' },
    a3cMapS: { es: 'Los 19 países de la coalición A3C · octubre de 2026', en: 'The coalition\u2019s 19 member countries · October 2026' },
    a3cMapLegM: { es: 'País miembro de la A3C', en: 'A3C member country' },
    a3cMapLegO: { es: 'Otros países', en: 'Other countries' },
    a3cTipCap: { es: 'octubre de 2026', en: 'October 2026' },
    cierre: {
      es: 'Síntesis en español del October 2026 Fact Sheet de la Embajada de Colombia (documento original en español e inglés, botón Ver / Descargar arriba). Las fotografías son las del propio documento.',
      en: 'English synthesis of the Embassy of Colombia\u2019s October 2026 Fact Sheet (original document in Spanish and English, View / Download button above). The photographs are from the document itself.'
    },
    cierreSep: {
      es: 'Síntesis en español del September 2026 Fact Sheet de la Embajada de Colombia (documento original en inglés, botón Ver / Descargar arriba; la versión en español estará disponible próximamente).',
      en: 'English synthesis of the Embassy of Colombia\u2019s September 2026 Fact Sheet (original document in English, View / Download button above; the Spanish version will be available soon).'
    },
    bars2: {
      es: [
        { org: 'Interdicción internacional y marítima', n: 6 },
        { org: 'Puertos, controles e interdicción terrestre', n: 5 },
        { org: 'Laboratorios e incautaciones en tierra', n: 3 }
      ],
      en: [
        { org: 'International and maritime interdiction', n: 6 },
        { org: 'Ports, checkpoints and inland interdiction', n: 5 },
        { org: 'Laboratories and land seizures', n: 3 }
      ]
    }
  };

  function esc(s) { return String(s == null ? '' : s); }
  function notifyResize() {
    try { window.parent && window.parent !== window && document.dispatchEvent(new Event('click')); } catch (e) {}
  }

  // ---------- Gráficos de barras ----------
  function bars(el, rows, orange) {
    if (!el) return;
    const max = Math.max.apply(null, rows.map(r => r.n)) || 1;
    el.innerHTML = rows.map(r =>
      '<div class="barrow"><span class="bl">' + esc(r.org) + '</span>' +
      '<span class="bartrack"><span class="barfill' + (orange ? ' or' : '') + '" style="width:' + Math.round(r.n / max * 100) + '%"></span></span>' +
      '<span class="bv">' + r.n + '</span></div>').join('');
  }
  function kpisHTML(x) {
    const arr = Array.isArray(x) ? x : x.kpis;
    return arr.map(k => '<div class="kpi"><span class="n">' + esc(k.n) + '</span><span class="l">' + esc(k.l) + '</span></div>').join('');
  }
  function renderCum() {
    const D = L(); if (!D) return;
    const kc = $('#cumKpis'); if (kc) kc.innerHTML = kpisHTML(D);
    bars($('#cumBars'), D.orgChart, false);
    bars($('#cumBars2'), TXT.bars2[lang], true);
  }

  // ---------- Tarjetas de operación (foto desde los datos ES, por posición) ----------
  function opCard(op, ph, photos) {
    const arr = photos || PH;
    const img = (ph !== null && ph !== undefined && arr[ph])
      ? '<img src="' + arr[ph] + '" alt="" loading="lazy">' : '';
    return '<article class="opcard">' + img + '<div>' +
      '<div class="opmeta"><span class="chip">' + esc(op.f) + '</span>' +
      '<span class="chip loc">' + esc(op.l) + '</span></div>' +
      '<div class="opf">' + esc(op.s) + '</div>' +
      '<div class="opr">' + op.r + '</div></div></article>';
  }

  // ---------- Acordeón ----------
  function accordion(titulo, badge, inner, open, cls) {
    return '<div class="acc' + (cls ? ' ' + cls : '') + (open ? ' open' : '') + '">' +
      '<button type="button" class="accbtn" aria-expanded="' + (open ? 'true' : 'false') + '">' +
      '<span class="acct">' + esc(titulo) + '</span>' +
      (badge ? '<span class="accb">' + esc(badge) + '</span>' : '') +
      '<span class="accx" aria-hidden="true">+</span></button>' +
      '<div class="accbody"' + (open ? '' : ' hidden') + '>' + inner + '</div></div>';
  }
  function bindAccordions(root) {
    root.querySelectorAll('.accbtn').forEach(btn => {
      btn.addEventListener('click', () => {
        const acc = btn.closest('.acc');
        const body = acc.querySelector('.accbody');
        const open = acc.classList.toggle('open');
        body.hidden = !open;
        btn.setAttribute('aria-expanded', open ? 'true' : 'false');
        notifyResize();
      });
    });
  }

  // ---------- Botón Ver / Descargar (24 nov 2026, orden de Juan) ----------
  // Un botón por fact sheet; al presionarlo despliega las opciones en
  // español e inglés. Octubre tiene ambos PDF y ambos Word editables;
  // septiembre solo el DOCX en inglés (la versión en español sale
  // deshabilitada, próximamente).
  function dlMenu(items) {
    const item = o => o.off
      ? '<span class="dlitem off">' + esc(o.label) + '</span>'
      : '<a class="dlitem" href="' + esc(o.href) + '" target="_blank" rel="noopener">' + esc(o.label) + '</a>';
    return '<span class="dlmenu"><button type="button" class="dlbtn" aria-haspopup="true" aria-expanded="false">' + TXT.verDl[lang] + '</button>' +
      '<span class="dlpop" hidden>' + items.map(item).join('') + '</span></span>';
  }

  // ---------- Países miembros de la A3C: fuera del cuadro, con mapa ----------
  // La fila «Países miembros» / «Member countries» de los datos se saca de
  // la ventana A3C y se presenta en una sección propia con el mapa de
  // Latinoamérica (js/mapa_a3c.js) y los países como fichas grandes.
  // Cada país se busca en MAPA_A3C_PAISES para resaltar su forma en el
  // mapa al pasar el cursor por la ficha (y al revés).
  function a3cNorm(s) { return String(s || '').replace(/^the\s+/i, '').trim().toLowerCase(); }
  function a3cPaises(D) {
    const items = (D.a3c && D.a3c.items) || [];
    const it = items.find(x => x.k === 'Países miembros' || x.k === 'Member countries');
    if (!it) return [];
    const conj = lang === 'en' ? ' and ' : ' y ';
    // «Trinidad y Tobago» / «Trinidad and Tobago» es un solo país: se
    // protege antes de partir, o el «y» / «and» de su nombre parte la
    // lista en dos (error visto en la prueba: «Trinidad» por un lado y
    // «Tobago and the United States» por el otro).
    const prot = 'Trinidad\u0001Tobago';
    const v = String(it.v || '').trim().replace(/\.$/, '')
      .replace(/Trinidad y Tobago/g, prot).replace(/Trinidad and Tobago/g, prot);
    const parts = v.split(',').map(s => s.trim()).filter(Boolean);
    if (!parts.length) return [];
    const last = parts.pop();
    const idx = last.indexOf(conj);
    if (idx > 0) { parts.push(last.slice(0, idx).trim(), last.slice(idx + conj.length).trim()); }
    else parts.push(last);
    const comp = lang === 'en' ? 'Trinidad and Tobago' : 'Trinidad y Tobago';
    return parts.map(s => s.split(prot).join(comp));
  }
  function a3cMapHTML(paises) {
    const chips = paises.map(n => {
      const meta = (window.MAPA_A3C_PAISES || []).find(p => a3cNorm(p[lang]) === a3cNorm(n));
      const disp = n.charAt(0).toUpperCase() + n.slice(1);
      return '<span class="a3cmap-chip" data-c="' + (meta ? meta.id : '') + '">' + esc(disp) + '</span>';
    }).join('');
    return '<section class="a3cmap" aria-label="' + esc(TXT.a3cMapT[lang]) + '">' +
      '<div class="a3cmap-head"><div><h3>' + esc(TXT.a3cMapT[lang]) + '</h3>' +
      '<p>' + esc(TXT.a3cMapS[lang]) + '</p></div>' +
      '<span class="a3cmap-count">' + paises.length + '</span></div>' +
      '<div class="a3cmap-body"><div class="a3cmap-map">' + (window.MAPA_A3C_SVG || '') +
      '<div class="a3cmap-leg"><span><i class="sw m"></i>' + esc(TXT.a3cMapLegM[lang]) + '</span>' +
      '<span><i class="sw o"></i>' + esc(TXT.a3cMapLegO[lang]) + '</span></div></div>' +
      '<div class="a3cmap-chips">' + chips + '</div></div></section>';
  }
  // ---------- Burbuja del gobernante (30 nov 2026, orden de Juan) ----------
  // Al pasar el cursor sobre cada país del mapa o sobre su ficha, una
  // burbuja con la foto del gobernante (a octubre de 2026), su cargo y su
  // partido (o «Independiente»). Datos en js/presidentes_a3c.js. La burbuja
  // sigue al cursor y se voltea si no cabe en la ventana.
  function a3cTipShow(id, x, y) {
    const d = (window.PRESIDENTES_A3C || {})[id];
    if (!d) return;
    let tip = document.getElementById('a3cTip');
    if (!tip) {
      tip = document.createElement('div');
      tip.id = 'a3cTip';
      tip.className = 'a3cmap-tip';
      document.body.appendChild(tip);
    }
    const li = lang === 'en' ? 1 : 0;
    tip.innerHTML = '<img src="' + d.f + '" alt="">' +
      '<div class="a3cmap-tip-tx"><b>' + esc(d.n) + '</b>' +
      '<span>' + esc(d.c[li]) + ' · ' + esc(d.p[li]) + '</span>' +
      '<i>' + esc(TXT.a3cTipCap[lang]) + '</i></div>';
    tip.style.display = 'flex';
    const w = tip.offsetWidth, h = tip.offsetHeight;
    let lx = x + 14, ty = y + 16;
    if (lx + w > window.innerWidth - 8) lx = x - w - 14;
    if (ty + h > window.innerHeight - 8) ty = y - h - 16;
    tip.style.left = Math.max(8, lx) + 'px';
    tip.style.top = Math.max(8, ty) + 'px';
  }
  function a3cTipHide() {
    const tip = document.getElementById('a3cTip');
    if (tip) tip.style.display = 'none';
  }
  function bindA3cMap(host) {
    const map = host.querySelector('.a3cmap-map');
    if (!map) return;
    host.querySelectorAll('.a3cmap-chip').forEach(ch => {
      const id = ch.getAttribute('data-c');
      if (!id) return;
      const shapes = Array.from(map.querySelectorAll('[data-c="' + id + '"]'));
      const on = () => { ch.classList.add('hl'); shapes.forEach(s => s.classList.add('hl')); };
      const off = () => { ch.classList.remove('hl'); shapes.forEach(s => s.classList.remove('hl')); };
      const tipOn = e => a3cTipShow(id, e.clientX, e.clientY);
      ch.addEventListener('mouseenter', on);
      ch.addEventListener('mouseleave', off);
      ch.addEventListener('mousemove', tipOn);
      ch.addEventListener('mouseleave', a3cTipHide);
      shapes.forEach(s => {
        s.addEventListener('mouseenter', on);
        s.addEventListener('mouseleave', off);
        s.addEventListener('mousemove', tipOn);
        s.addEventListener('mouseleave', a3cTipHide);
      });
    });
  }

  // ---------- Vista de octubre ----------
  function renderOct() {
    const host = $('#monthOct');
    const D = L(), ES = window.FS_OCT;
    if (!host || !D || !ES) return;
    let h = '';
    h += '<div class="fshero"><h2>' + esc(D.titulo) + '</h2>' +
      '<p class="fssub">' + esc(D.subtitulo) + '</p>' +
      '<div class="fsmeta"><span>' + TXT.periodo[lang] + ': <b>' + esc(D.periodo) + '</b></span>' +
      '<span><b>' + esc(D.version) + '</b></span>' +
      dlMenu([
        { href: ES.pdf, label: 'Español (PDF)' },
        { href: window.FS_OCT_EN.pdf, label: 'English (PDF)' },
        { href: 'informes/October_Fact_Sheet_ES_v.03.12.26.docx', label: 'Español (Word editable)' },
        { href: 'informes/October_Fact_Sheet_v.12.3.26.docx', label: 'English (Word editable)' }
      ]) + '</div></div>';
    h += '<div class="kpis kpis2">' + kpisHTML(D.kpisFS || D.kpis.slice(0, 2)) + '</div>';

    const a3cItems = D.a3c.items.filter(it => it.k !== 'Países miembros' && it.k !== 'Member countries');
    const a3cInner = '<p class="accintro">' + esc(D.a3c.intro) + '</p><div class="a3cgrid">' +
      a3cItems.map(it => '<div class="a3c"><span class="k">' + esc(it.k) + '</span><span class="v">' + esc(it.v) + '</span></div>').join('') + '</div>';
    h += '<p class="accsec">' + TXT.a3cSec[lang] + '</p>' +
      accordion('Americas Counter Cartel Coalition (A3C)', TXT.a3cBadge[lang], a3cInner, true, 'acc-a3c');
    const paises = a3cPaises(D);
    if (paises.length) h += a3cMapHTML(paises);

    let lastSec = '';
    D.grupos.forEach((g, gi) => {
      if (g.seccion !== lastSec) { h += '<p class="accsec">' + esc(g.seccion) + '</p>'; lastSec = g.seccion; }
      const inner = (g.nota ? '<p class="accnote">' + esc(g.nota) + '</p>' : '') +
        '<div class="opgrid">' + g.ops.map((op, oi) => opCard(op, ES.grupos[gi].ops[oi].ph)).join('') + '</div>';
      h += accordion(g.titulo, g.badge, inner, false);
    });

    h += '<p class="accnote" style="margin-top:16px">' + TXT.cierre[lang] + '</p>';
    host.innerHTML = h;
    bindAccordions(host);
    bindA3cMap(host);
  }


  // ---------- Vista de septiembre (no toca octubre) ----------
  function renderSep() {
    const host = $('#monthSep');
    const D = LS(), ES = window.FS_SEP;
    const PH_SEP = window.FS_PHOTOS_SEP || [];
    if (!host || !D || !ES) return;
    let h = '';
    h += '<div class="fshero"><h2>' + esc(D.titulo) + '</h2>' +
      '<p class="fssub">' + esc(D.subtitulo) + '</p>' +
      '<div class="fsmeta"><span>' + TXT.periodo[lang] + ': <b>' + esc(D.periodo) + '</b></span>' +
      '<span><b>' + esc(D.version) + '</b></span>' +
      dlMenu([{ off: true, label: 'Español · ' + TXT.prox[lang] }, { href: window.FS_SEP_EN.pdf, label: 'English (DOCX)' }]) + '</div></div>';
    h += '<div class="kpis kpis2">' + kpisHTML(D.kpisFS || D.kpis.slice(0, 2)) + '</div>';

    let lastSec = '';
    D.grupos.forEach((g, gi) => {
      if (g.seccion !== lastSec) { h += '<p class="accsec">' + esc(g.seccion) + '</p>'; lastSec = g.seccion; }
      const inner = (g.nota ? '<p class="accnote">' + esc(g.nota) + '</p>' : '') +
        '<div class="opgrid">' + g.ops.map((op, oi) => opCard(op, ES.grupos[gi].ops[oi].ph, PH_SEP)).join('') + '</div>';
      h += accordion(g.titulo, g.badge, inner, false);
    });

    h += '<p class="accnote" style="margin-top:16px">' + TXT.cierreSep[lang] + '</p>';
    host.innerHTML = h;
    bindAccordions(host);
  }

  // ---------- Aplicar idioma a todo ----------
  function applyLang() {
    document.documentElement.lang = lang;
    document.title = lang === 'es'
      ? 'Informes en seguridad, defensa y drogas · Todo · Embajada de Colombia en Estados Unidos'
      : 'Reports on Security, Defense and Drugs · Todo · Embassy of Colombia in the United States';
    const fl = $('#footlogo');
    if (fl) fl.alt = T.pgEmb[lang];
    Object.keys(T).forEach(id => {
      const el = document.getElementById(id);
      if (el) el.innerHTML = T[id][lang];
    });
    const btn = $('#btnLang');
    if (btn) { btn.classList.toggle('en', lang === 'en'); btn.setAttribute('aria-checked', lang === 'en' ? 'true' : 'false'); }
    renderCum();
    renderOct();
    renderSep();
    notifyResize();
  }
  const btnLang = $('#btnLang');
  if (btnLang) btnLang.addEventListener('click', () => {
    lang = lang === 'es' ? 'en' : 'es';
    try { localStorage.setItem('informes_lang', lang); localStorage.setItem('todo_lang', lang); } catch (e) {}
    applyLang();
  });

  // ---------- Bloques principales: desplegar / plegar al repetir clic ----------
  const tabCum = $('#tabCum'), tabFs = $('#tabFs');
  const viewCum = $('#viewCum'), viewFs = $('#viewFs');
  let openBlock = 'fs';
  function paintBlocks() {
    viewCum.hidden = openBlock !== 'cum';
    viewFs.hidden = openBlock !== 'fs';
    tabCum.classList.toggle('on', openBlock === 'cum');
    tabFs.classList.toggle('on', openBlock === 'fs');
    tabCum.setAttribute('aria-selected', openBlock === 'cum' ? 'true' : 'false');
    tabFs.setAttribute('aria-selected', openBlock === 'fs' ? 'true' : 'false');
  }
  function toggleBlock(which) {
    if (which === 'cum') return; // CI deshabilitado de nuevo (24 nov 2026, orden de Juan)
    openBlock = (openBlock === which) ? null : which;
    paintBlocks();
    notifyResize();
  }
  tabCum.addEventListener('click', () => toggleBlock('cum'));
  tabFs.addEventListener('click', () => toggleBlock('fs'));
  paintBlocks();

  // ---------- Meses: desplegar / plegar al repetir clic ----------
  const views = { sep: $('#monthSep'), oct: $('#monthOct'), nov: $('#monthNov'), dec: $('#monthDec') };
  let openMonth = 'oct';
  function paintMonths() {
    Object.keys(views).forEach(k => { if (views[k]) views[k].hidden = (k !== openMonth); });
    document.querySelectorAll('.month').forEach(b => b.classList.toggle('on', b.dataset.m === openMonth));
  }
  document.querySelectorAll('.month').forEach(btn => {
    btn.addEventListener('click', () => {
      openMonth = (openMonth === btn.dataset.m) ? null : btn.dataset.m;
      paintMonths();
      notifyResize();
    });
  });
  paintMonths();

  // ---------- Meses anteriores: panel deslizable a la izquierda (25 nov 2026) ----------
  const btnPrev = $('#btnPrev'), prevPanel = $('#prevPanel');
  if (btnPrev && prevPanel) btnPrev.addEventListener('click', () => {
    const open = prevPanel.classList.toggle('open');
    btnPrev.setAttribute('aria-expanded', open ? 'true' : 'false');
    notifyResize();
  });

  // ---------- Menú Ver / Descargar: abrir/cerrar (delegado) ----------
  // Un solo listener en document: sobrevive a los re-renders de
  // renderOct/renderSep al cambiar el idioma. Clic en el botón abre o
  // cierra su menú; cualquier otro clic (incluida una opción) lo cierra.
  document.addEventListener('click', ev => {
    const t = ev.target;
    const btn = t && t.closest ? t.closest('.dlbtn') : null;
    let pop = null, wasOpen = false;
    if (btn) { pop = btn.parentElement.querySelector('.dlpop'); wasOpen = pop ? !pop.hidden : false; }
    document.querySelectorAll('.dlpop').forEach(p => { p.hidden = true; });
    document.querySelectorAll('.dlbtn').forEach(b => b.setAttribute('aria-expanded', 'false'));
    if (btn && pop && !wasOpen) { pop.hidden = false; btn.setAttribute('aria-expanded', 'true'); }
  });
  document.addEventListener('keydown', ev => {
    if (ev.key !== 'Escape') return;
    document.querySelectorAll('.dlpop').forEach(p => { p.hidden = true; });
    document.querySelectorAll('.dlbtn').forEach(b => b.setAttribute('aria-expanded', 'false'));
  });

  // ---------- Enlace directo al mapa A3C (30 nov 2026, orden de Juan) ----------
  // El botón Shield of the Americas lleva directo al mapa interactivo, sin
  // pasar por Fact Sheets: informes.html#mapa-a3c abre el bloque de Fact
  // Sheets en octubre y baja hasta el mapa. Se expone en window para que
  // la página principal pueda llamarlo dentro del iframe.
  function goToA3cMap() {
    openBlock = 'fs'; paintBlocks();
    openMonth = 'oct'; paintMonths();
    const m = document.querySelector('.a3cmap');
    if (m) m.scrollIntoView({ behavior: 'smooth', block: 'start' });
    notifyResize();
  }
  window.goToA3cMap = goToA3cMap;
  if (window.location.hash === '#mapa-a3c') setTimeout(goToA3cMap, 60);
  window.addEventListener('hashchange', () => {
    if (window.location.hash === '#mapa-a3c') goToA3cMap();
  });

  applyLang();
})();
