/* Produktseite PLC#: Navigation, Scroll-Animationen, Tool-Filter, Editions-Baum, Hero-Reiter (docs/specs/GitHubLanding.md 3.5) */
(function () {
  'use strict';
  var doc = document, root = doc.documentElement;
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  function $(s, c) { return (c || doc).querySelector(s); }
  function $$(s, c) { return Array.prototype.slice.call((c || doc).querySelectorAll(s)); }

  // --- Kopfzeile, Fortschritt, nach oben ---
  var header = $('.site-header');
  var progress = doc.createElement('div'); progress.className = 'scroll-progress'; doc.body.appendChild(progress);
  var top = doc.createElement('button'); top.className = 'to-top'; top.type = 'button'; top.setAttribute('aria-label', root.lang === 'de' ? 'Nach oben' : 'Back to top');
  top.innerHTML = '<svg class="icon" aria-hidden="true"><use href="' + (root.getAttribute('data-base') || '') + 'assets/icons.svg#Icon.AngleUp"/></svg>';
  top.addEventListener('click', function () { window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' }); });
  doc.body.appendChild(top);
  var ticking = false;
  function onScroll() {
    ticking = false;
    var y = window.scrollY || root.scrollTop, max = Math.max(root.scrollHeight, root.getBoundingClientRect().height) - window.innerHeight;
    if (header) header.classList.toggle('scrolled', y > 10);
    progress.style.transform = 'scaleX(' + (max > 0 ? Math.min(1, y / max) : 0) + ')';
    top.classList.toggle('show', y > 900);
  }
  window.addEventListener('scroll', function () { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
  onScroll();

  // --- Menue (mobil) ---
  var toggle = $('.menu-toggle');
  if (toggle) {
    toggle.addEventListener('click', function () {
      var open = !doc.body.classList.contains('menu-open');
      doc.body.classList.toggle('menu-open', open);
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    $$('.nav a').forEach(function (a) { a.addEventListener('click', function () { doc.body.classList.remove('menu-open'); toggle.setAttribute('aria-expanded', 'false'); }); });
    doc.addEventListener('keydown', function (e) { if (e.key === 'Escape') doc.body.classList.remove('menu-open'); });
  }

  // --- Aktiver Abschnitt in der Navigation ---
  var navLinks = $$('.nav a[href^="#"]');
  if (navLinks.length && 'IntersectionObserver' in window) {
    var byId = {};
    navLinks.forEach(function (a) { byId[a.getAttribute('href').slice(1)] = a; });
    var sectionObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting && byId[e.target.id]) {
          navLinks.forEach(function (a) { a.classList.remove('active'); });
          byId[e.target.id].classList.add('active');
        }
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    Object.keys(byId).forEach(function (id) { var s = doc.getElementById(id); if (s) sectionObserver.observe(s); });
  }

  // --- Einblenden beim Scrollen (gestaffelt innerhalb von [data-stagger]) ---
  $$('[data-stagger]').forEach(function (group) {
    var step = parseFloat(group.getAttribute('data-stagger')) || 0.07;
    $$('.reveal', group).forEach(function (el, i) { el.style.setProperty('--d', (Math.min(i, 10) * step) + 's'); });
  });
  var reveals = $$('.reveal');
  if (!reduce && 'IntersectionObserver' in window) {
    var revealObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); revealObserver.unobserve(e.target); } });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    reveals.forEach(function (el) { revealObserver.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add('in'); });
  }

  // --- Lichtkegel auf Karten, Klick-Welle auf Knoepfen ---
  // Mausposition in CSS-Pixeln des Elements: auf breiten Bildschirmen ist die Seite per zoom vergroessert (site.css)
  function scaleOf(el, r) { return (el.offsetWidth && r.width / el.offsetWidth) || 1; }
  doc.addEventListener('pointermove', function (e) {
    var card = e.target.closest && e.target.closest('.card');
    if (!card) return;
    var r = card.getBoundingClientRect(), z = scaleOf(card, r);
    card.style.setProperty('--mx', (e.clientX - r.left) / z + 'px');
    card.style.setProperty('--my', (e.clientY - r.top) / z + 'px');
  }, { passive: true });
  doc.addEventListener('click', function (e) {
    var btn = e.target.closest && e.target.closest('.btn');
    if (!btn || reduce) return;
    var r = btn.getBoundingClientRect(), z = scaleOf(btn, r), size = Math.max(r.width, r.height) / z;
    var wave = doc.createElement('span'); wave.className = 'ripple';
    wave.style.width = wave.style.height = size + 'px';
    wave.style.left = ((e.clientX - r.left) / z - size / 2) + 'px'; wave.style.top = ((e.clientY - r.top) / z - size / 2) + 'px';
    btn.appendChild(wave);
    setTimeout(function () { wave.remove(); }, 650);
  });

  // --- Zaehler ---
  $$('[data-count]').forEach(function (el) {
    var target = parseInt(el.getAttribute('data-count'), 10), suffix = el.getAttribute('data-suffix') || '';
    if (reduce || !('IntersectionObserver' in window)) { el.textContent = target + suffix; return; }
    var io = new IntersectionObserver(function (entries) {
      if (!entries[0].isIntersecting) return;
      io.disconnect();
      var start = performance.now();
      (function frame(now) {
        var p = Math.min(1, (now - start) / 1200), eased = 1 - Math.pow(1 - p, 3);
        el.textContent = Math.round(target * eased) + suffix;
        if (p < 1) requestAnimationFrame(frame);
      })(start);
    });
    io.observe(el);
  });

  // --- Tool-Uebersicht: Suche und Filter (Steuerung, Edition), Karten oder Tabelle ---
  var search = $('#tool-search'), edition = $('#tool-edition'), cards = $$('.tool-card'), platform = 'all';
  var table = null, sortKey = 'group', sortDir = 1;
  function applyFilter() {
    var words = (search ? search.value : '').toLowerCase().split(/\s+/).filter(Boolean);
    var maxEd = edition && edition.value !== '' ? +edition.value : 9;
    var shown = 0;
    cards.forEach(function (card) {
      var text = card.getAttribute('data-text') || card.textContent.toLowerCase();
      var ok = (platform === 'all' || card.getAttribute('data-' + platform) === '1') && +(card.getAttribute('data-ed') || 0) <= maxEd &&
        words.every(function (w) { return text.indexOf(w) >= 0; });
      card.classList.toggle('hide', !ok);
      if (card._row) card._row.hidden = !ok;
      if (ok) shown++;
    });
    $$('.tools-group').forEach(function (g) {
      var visible = $$('.tool-card:not(.hide)', g).length, n = $('h3 .n', g);
      g.hidden = !visible;
      if (n) n.textContent = visible;
    });
    // Plattform-Filter sichtbar machen: das andere Plattform-Etikett tritt zurueck
    root.setAttribute('data-platform', platform);
    var empty = $('.tools-empty'); if (empty) empty.style.display = shown ? 'none' : 'block';
  }
  if (search) search.addEventListener('input', applyFilter);
  if (edition) edition.addEventListener('change', applyFilter);
  $$('.chip[data-filter]').forEach(function (chip) {
    chip.addEventListener('click', function () {
      $$('.chip[data-filter]').forEach(function (c) { c.classList.toggle('active', c === chip); c.setAttribute('aria-pressed', c === chip ? 'true' : 'false'); });
      platform = chip.getAttribute('data-filter');
      applyFilter();
    });
  });

  // Verweis auf die Uebersicht mit gesetztem Filter (Abschnitt PLC# Remote)
  // Preiskarten: statt Tool-Listen Anzahl und Sprung in die Übersicht mit gesetztem Editionsfilter (Nutzer 2026-12-26)
  $$('[data-set-edition]').forEach(function (a) {
    var max = +a.getAttribute('data-set-edition'), n = cards.filter(function (c) { return +(c.getAttribute('data-ed') || 0) <= max; }).length, count = $('span', a);
    if (n && count) count.textContent = '(' + n + ')';
    a.addEventListener('click', function () {
      if (!edition) return;
      if (search) search.value = '';
      var all = $('.chip[data-filter="all"]'); if (all) all.click();
      edition.value = String(max); applyFilter();
    });
  });
  $$('[data-set-filter]').forEach(function (a) {
    a.addEventListener('click', function () { var chip = $('.chip[data-filter="' + a.getAttribute('data-set-filter') + '"]'); if (chip) chip.click(); });
  });

  // Tabelle aus den Karten (Nutzer 2026-12-17: „Tool-Übersicht auch tabellarisch anzeigen (umschaltbar, sortierbar und filterbar)“)
  var DE = (root.lang || 'en').slice(0, 2) === 'de';
  var COLS = [['name', 'Tool'], ['group', DE ? 'Bereich' : 'Area'], ['desc', DE ? 'Beschreibung' : 'Description'],
    ['plc', DE ? 'Steuerung' : 'PLC'], ['env', DE ? 'Läuft in' : 'Runs in'], ['ed', 'Edition'], ['go', '<span class="sr-only">' + (DE ? 'Zur Tool-Seite' : 'Tool page') + '</span>']];
  function tag(cls, text) { return '<span class="tag ' + cls + '">' + text + '</span>'; }
  function buildTable() {
    var wrap = doc.createElement('div');
    wrap.className = 'tool-table-wrap';
    wrap.innerHTML = '<table class="tool-table"><thead><tr>' + COLS.map(function (c) {
      var plain = c[0] === 'desc' || c[0] === 'go';
      return '<th class="c-' + c[0] + '"' + (plain ? '' : ' aria-sort="none"') + '>' + (plain ? c[1] : '<button type="button" data-k="' + c[0] + '">' + c[1] + '</button>') + '</th>';
    }).join('') + '</tr></thead><tbody></tbody></table>';
    var body = $('tbody', wrap);
    cards.forEach(function (card, i) {
      var tr = doc.createElement('tr');
      var plc = (card.getAttribute('data-tc') === '1' ? tag('tc', 'TwinCAT') : '') + (card.getAttribute('data-tia') === '1' ? tag('tia', 'TIA Portal') : '');
      var env = (card.getAttribute('data-vs') === '1' ? tag('', 'VS / XAE') : '') + (card.getAttribute('data-cmp') === '1' ? tag('', 'Companion') : '') + ($('.tag.remote', card) ? $('.tag.remote', card).outerHTML : '');
      var ed = $('.head .ed', card);
      tr.innerHTML = '<td class="c-name"><a href="' + card.getAttribute('href') + '">' + $('.head .ti', card).innerHTML + '<b>' + $('.head b', card).innerHTML + '</b></a></td>' +
        '<td class="c-group">' + (card.getAttribute('data-group') || '') + '</td><td class="c-desc">' + ($('p', card) ? $('p', card).innerHTML : '') + '</td>' +
        '<td class="c-plc">' + plc + '</td><td class="c-env">' + env + '</td><td class="c-ed">' + (ed ? ed.outerHTML : '') + '</td>' +
        '<td class="c-go" aria-hidden="true"><svg class="icon"><use href="' + (root.getAttribute('data-base') || '') + 'assets/icons.svg#Icon.ArrowRight"/></svg></td>';
      // Die ganze Zeile fuehrt zur Tool-Seite; Strg oder Umschalt öffnen wie bei einem Link einen neuen Tab, markierter Text bleibt markiert
      tr.addEventListener('click', function (e) {
        if (e.target.closest('a') || String(window.getSelection())) return;
        if (e.ctrlKey || e.metaKey || e.shiftKey) window.open(card.href, '_blank', 'noopener'); else window.location.href = card.href;
      });
      tr.addEventListener('auxclick', function (e) { if (e.button === 1 && !e.target.closest('a')) window.open(card.href, '_blank', 'noopener'); });
      tr._sort = {
        i: i, name: $('.head b', card).textContent.toLowerCase(), group: +(card.getAttribute('data-gi') || 0),
        plc: (card.getAttribute('data-tc') === '1' ? 1 : 0) * 2 + (card.getAttribute('data-tia') === '1' ? 1 : 0),
        env: (card.getAttribute('data-vs') === '1' ? 1 : 0) * 2 + (card.getAttribute('data-cmp') === '1' ? 1 : 0) + (card.getAttribute('data-remote') === '1' ? 4 : 0), ed: +(card.getAttribute('data-ed') || 0)
      };
      card._row = tr;
      body.appendChild(tr);
    });
    $$('th button', wrap).forEach(function (b) {
      b.addEventListener('click', function () {
        var k = b.getAttribute('data-k');
        sortDir = sortKey === k ? -sortDir : 1;
        sortKey = k;
        sortTable();
      });
    });
    var groups = $$('.tools-group');
    groups[groups.length - 1].parentNode.insertBefore(wrap, groups[groups.length - 1].nextSibling);
    return wrap;
  }
  // Sortieren: bei Gleichstand nach Bereich und Reihenfolge der Uebersicht
  function sortTable() {
    var body = $('tbody', table), rows = $$('tr', body);
    rows.sort(function (a, b) {
      var x = a._sort, y = b._sort, d = 0;
      if (sortKey === 'name') d = x.name.localeCompare(y.name);
      else if (sortKey !== 'group') d = x[sortKey] - y[sortKey];
      return d * sortDir || (x.group - y.group) * (sortKey === 'group' ? sortDir : 1) || x.i - y.i;
    });
    rows.forEach(function (r) { body.appendChild(r); });
    $$('th[aria-sort]', table).forEach(function (th) {
      var on = $('button', th).getAttribute('data-k') === sortKey;
      th.setAttribute('aria-sort', on ? (sortDir > 0 ? 'ascending' : 'descending') : 'none');
    });
  }
  function setView(v) {
    if (v === 'table' && !table) { table = buildTable(); sortTable(); applyFilter(); }
    var section = $('#tools');
    if (section) section.classList.toggle('as-table', v === 'table');
    $$('.chip[data-view]').forEach(function (c) { var on = c.getAttribute('data-view') === v; c.classList.toggle('active', on); c.setAttribute('aria-pressed', on ? 'true' : 'false'); });
    try { sessionStorage.setItem('plcsharp.toolview', v); } catch (e) { /* ohne Speicher bis zum Verlassen der Seite */ }
  }
  $$('.chip[data-view]').forEach(function (chip) { chip.addEventListener('click', function () { setView(chip.getAttribute('data-view')); }); });
  // Jeder Besuch beginnt mit den Karten (Nutzer 2026-12-31); die Tabelle bleibt nur beim Zurueckkommen von einer Tool-Seite
  try { localStorage.removeItem('plcsharp.toolview'); if (sessionStorage.getItem('plcsharp.toolview') === 'table' && cards.length) setView('table'); } catch (e) { /* ohne Speicher Karten */ }

  // --- Editions-Baum ---
  var tree = $('.etree');
  if (tree) {
    tree.addEventListener('click', function (e) {
      var row = e.target.closest('.etree-row[aria-expanded]');
      if (!row) return;
      var node = row.parentNode, open = !node.classList.contains('open');
      node.classList.toggle('open', open);
      row.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    function setAll(open) {
      $$('.etree-node', tree).forEach(function (n) {
        if (n.classList.contains('etree-group') && !open) return;
        n.classList.toggle('open', open);
        var r = n.firstElementChild; if (r && r.hasAttribute('aria-expanded')) r.setAttribute('aria-expanded', open ? 'true' : 'false');
      });
    }
    var expand = $('[data-tree="expand"]', tree), collapse = $('[data-tree="collapse"]', tree);
    if (expand) expand.addEventListener('click', function () { setAll(true); });
    if (collapse) collapse.addEventListener('click', function () { setAll(false); });
    var summary = $('.etree-summary'), focus = null;
    $$('.edcol', tree).forEach(function (col) {
      col.addEventListener('click', function () {
        var ed = col.getAttribute('data-ed');
        focus = focus === ed ? null : ed;
        $$('.edcol', tree).forEach(function (c) { c.classList.toggle('on', c.getAttribute('data-ed') === focus); c.setAttribute('aria-pressed', c.getAttribute('data-ed') === focus ? 'true' : 'false'); });
        tree.classList.toggle('focus', !!focus);
        $$('.cell', tree).forEach(function (c) { c.classList.toggle('focus', !!focus && c.classList.contains('c-' + focus)); });
        if (summary) {
          if (!focus) { summary.textContent = ''; return; }
          var full = $$('.etree-tool > .etree-row .cell.c-' + focus + '.full', tree).length;
          var part = $$('.etree-tool > .etree-row .cell.c-' + focus + '.part', tree).length;
          summary.textContent = (summary.getAttribute('data-template') || '{ed}: {full} / {part}')
            .replace('{ed}', col.textContent.trim()).replace('{full}', full).replace('{part}', part);
        }
      });
    });
  }

  // --- Hero-Reiter ---
  // Vorfuehrung einhaengen; liefert die Dauer eines Durchlaufs in ms (0 ohne mock.js)
  function mountMock(stage, id, opt) {
    if (!window.PlcMock || !stage) return 0;
    var ms = window.PlcMock.mount(stage, id, opt) || 0;
    stage.classList.remove('swap-in'); void stage.offsetWidth; stage.classList.add('swap-in');
    return ms;
  }
  // Hero: Tools wechseln von selbst (auch bei reduzierter Bewegung, Nutzer 2026-12-17); Dauer = ein Durchlauf der Vorfuehrung,
  // begrenzt auf data-min..data-max Sekunden; data-chips waehlt den Ausschnitt (z. B. Widgets bei QuickDashboard)
  $$('.hero-tabs, .app-tabs').forEach(function (tabs) {
    // data-stage: Buehne an anderer Stelle; data-phone: Handy daneben mit derselben Ansicht in der App (sonst faehrt es weg)
    var place = tabs.getAttribute('data-stage'), stage = place ? $(place) : $('.mock-stage', tabs.parentNode);
    var buttons = $$('button', tabs), index = 0, timer = null, paused = false;
    var phone = $(tabs.getAttribute('data-phone-stage') || '#none'), group = phone && phone.closest('.hero-stage');
    function options(chips) { return chips ? { chips: chips.split(',').map(Number) } : null; }
    function isVisible() { var r = stage.getBoundingClientRect(); return r.bottom > 0 && r.top < window.innerHeight && !doc.hidden; }
    var min = parseFloat(tabs.getAttribute('data-min')) || 8, max = parseFloat(tabs.getAttribute('data-max')) || 16;
    function show(i) {
      index = (i + buttons.length) % buttons.length;
      var b = buttons[index], chips = b.getAttribute('data-chips'), app = b.getAttribute('data-phone');
      buttons.forEach(function (x, j) { x.classList.toggle('active', j === index); x.setAttribute('aria-selected', j === index ? 'true' : 'false'); });
      var ms = mountMock(stage, b.getAttribute('data-mock'), options(chips));
      if (group) {
        group.classList.toggle('solo', !app);
        if (app) mountMock(phone, app, options(b.getAttribute('data-phone-chips')));
      }
      var dur = Math.min(max, Math.max(min, ms / 1000));
      tabs.style.setProperty('--dur', dur + 's');
      clearTimeout(timer);
      // Erst weiterschalten, wenn die Buehne zu sehen ist (sonst beginnt man beim Hinscrollen irgendwo)
      if (!paused) timer = setTimeout(function next() { if (isVisible()) show(index + 1); else timer = setTimeout(next, 500); }, dur * 1000);
    }
    // Schmal: nur Tools mit Ansicht in der App (die anderen Knoepfe blendet das Stylesheet aus)
    if (group && window.matchMedia('(max-width: 860px)').matches) buttons = buttons.filter(function (b) { return b.hasAttribute('data-phone'); });
    buttons.forEach(function (b, j) { b.addEventListener('click', function () { paused = true; tabs.classList.add('paused'); show(j); }); });
    show(0);
  });

  // --- Inhaltsverzeichnis der Tool-Seite ---
  var tocLinks = $$('.toc a');
  if (tocLinks.length && 'IntersectionObserver' in window) {
    var tocObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        tocLinks.forEach(function (a) { a.classList.toggle('active', a.getAttribute('href') === '#' + e.target.id); });
      });
    }, { rootMargin: '-20% 0px -70% 0px' });
    tocLinks.forEach(function (a) { var t = doc.getElementById(a.getAttribute('href').slice(1)); if (t) tocObserver.observe(t); });
  }
})();
