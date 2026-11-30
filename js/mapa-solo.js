// ---------- Mapa A3C, vista sola (30 nov 2026, orden de Juan) ----------
// mapa-a3c.html muestra ÚNICAMENTE la sección del mapa de países miembros
// de la A3C (sin Fact Sheets, sin Cumulative Indicators, sin el resto del
// fact sheet de octubre). Es la página que abre el botón Shield of the
// Americas del panel Alianzas. Reutiliza los datos de js/mapa_a3c.js
// (geometría y nombres), js/presidentes_a3c.js (burbuja del gobernante) y
// los estilos .a3cmap* de css/informes.css, así que se ve exactamente igual
// que esa sección dentro de Informes. El idioma es el global
// (localStorage todo_lang), con su propio switch en la franja superior.
(function () {
  var TXT = {
    a3cMapT: { es: 'Países miembros del Escudo de las Américas', en: 'Member countries of the Shield of the Americas' },
    a3cMapS: { es: 'Los 19 países de la coalición A3C · octubre de 2026', en: 'The coalition\u2019s 19 member countries · October 2026' },
    a3cMapLegM: { es: 'País miembro de la A3C', en: 'A3C member country' },
    a3cMapLegO: { es: 'Otros países', en: 'Other countries' },
    a3cTipCap: { es: 'octubre de 2026', en: 'October 2026' }
  };
  var lang = 'es';
  try { lang = localStorage.getItem('todo_lang') || localStorage.getItem('informes_lang') || 'es'; } catch (e) {}
  if (lang !== 'en') lang = 'es';
  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }
  function a3cNorm(s) { return String(s || '').replace(/^the\s+/i, '').trim().toLowerCase(); }
  function a3cMapHTML(paises) {
    var chips = paises.map(function (n) {
      var meta = (window.MAPA_A3C_PAISES || []).find(function (p) { return a3cNorm(p[lang]) === a3cNorm(n); });
      var disp = n.charAt(0).toUpperCase() + n.slice(1);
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
  // ---------- Burbuja del gobernante (igual que en informes.js) ----------
  function a3cTipShow(id, x, y) {
    var d = (window.PRESIDENTES_A3C || {})[id];
    if (!d) return;
    var tip = document.getElementById('a3cTip');
    if (!tip) {
      tip = document.createElement('div');
      tip.id = 'a3cTip';
      tip.className = 'a3cmap-tip';
      document.body.appendChild(tip);
    }
    var li = lang === 'en' ? 1 : 0;
    tip.innerHTML = '<img src="' + d.f + '" alt="">' +
      '<div class="a3cmap-tip-tx"><b>' + esc(d.n) + '</b>' +
      '<span>' + esc(d.c[li]) + ' · ' + esc(d.p[li]) + '</span>' +
      '<i>' + esc(TXT.a3cTipCap[lang]) + '</i></div>';
    tip.style.display = 'flex';
    var w = tip.offsetWidth, h = tip.offsetHeight;
    var lx = x + 14, ty = y + 16;
    if (lx + w > window.innerWidth - 8) lx = x - w - 14;
    if (ty + h > window.innerHeight - 8) ty = y - h - 16;
    tip.style.left = Math.max(8, lx) + 'px';
    tip.style.top = Math.max(8, ty) + 'px';
  }
  function a3cTipHide() {
    var tip = document.getElementById('a3cTip');
    if (tip) tip.style.display = 'none';
  }
  function bindA3cMap(host) {
    var map = host.querySelector('.a3cmap-map');
    if (!map) return;
    host.querySelectorAll('.a3cmap-chip').forEach(function (ch) {
      var id = ch.getAttribute('data-c');
      if (!id) return;
      var shapes = Array.from(map.querySelectorAll('[data-c="' + id + '"]'));
      var on = function () { ch.classList.add('hl'); shapes.forEach(function (s) { s.classList.add('hl'); }); };
      var off = function () { ch.classList.remove('hl'); shapes.forEach(function (s) { s.classList.remove('hl'); }); };
      var tipOn = function (e) { a3cTipShow(id, e.clientX, e.clientY); };
      ch.addEventListener('mouseenter', on);
      ch.addEventListener('mouseleave', off);
      ch.addEventListener('mousemove', tipOn);
      ch.addEventListener('mouseleave', a3cTipHide);
      shapes.forEach(function (s) {
        s.addEventListener('mouseenter', on);
        s.addEventListener('mouseleave', off);
        s.addEventListener('mousemove', tipOn);
        s.addEventListener('mouseleave', a3cTipHide);
      });
    });
  }
  function render() {
    var host = document.getElementById('mapaHost');
    if (!host) return;
    var paises = (window.MAPA_A3C_PAISES || []).map(function (p) { return p[lang]; });
    host.innerHTML = a3cMapHTML(paises);
    bindA3cMap(host);
    document.title = TXT.a3cMapT[lang] + ' · Shield of the Americas';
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
