/* Produktseite PLC#: Navigation, Scroll-Animationen, Tool-Filter, Editions-Baum, Showcase (docs/specs/GitHubLanding.md 3.5) */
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
    var y = window.scrollY || root.scrollTop, max = root.scrollHeight - window.innerHeight;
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
  doc.addEventListener('pointermove', function (e) {
    var card = e.target.closest && e.target.closest('.card');
    if (!card) return;
    var r = card.getBoundingClientRect();
    card.style.setProperty('--mx', (e.clientX - r.left) + 'px');
    card.style.setProperty('--my', (e.clientY - r.top) + 'px');
  }, { passive: true });
  doc.addEventListener('click', function (e) {
    var btn = e.target.closest && e.target.closest('.btn');
    if (!btn || reduce) return;
    var r = btn.getBoundingClientRect(), size = Math.max(r.width, r.height);
    var wave = doc.createElement('span'); wave.className = 'ripple';
    wave.style.width = wave.style.height = size + 'px';
    wave.style.left = (e.clientX - r.left - size / 2) + 'px'; wave.style.top = (e.clientY - r.top - size / 2) + 'px';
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

  // --- Tool-Uebersicht: Suche und Filter ---
  var search = $('#tool-search'), cards = $$('.tool-card'), platform = 'all';
  function applyFilter() {
    var words = (search ? search.value : '').toLowerCase().split(/\s+/).filter(Boolean);
    var shown = 0;
    cards.forEach(function (card) {
      var text = card.getAttribute('data-text') || card.textContent.toLowerCase();
      var ok = (platform === 'all' || card.getAttribute('data-' + platform) === '1') && words.every(function (w) { return text.indexOf(w) >= 0; });
      card.classList.toggle('hide', !ok);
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
  $$('.chip[data-filter]').forEach(function (chip) {
    chip.addEventListener('click', function () {
      $$('.chip[data-filter]').forEach(function (c) { c.classList.toggle('active', c === chip); c.setAttribute('aria-pressed', c === chip ? 'true' : 'false'); });
      platform = chip.getAttribute('data-filter');
      applyFilter();
    });
  });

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

  // --- Showcase und Hero-Reiter ---
  function mountMock(stage, id) {
    if (!window.PlcMock || !stage) return;
    window.PlcMock.mount(stage, id);
    if (!reduce) { stage.classList.remove('swap-in'); void stage.offsetWidth; stage.classList.add('swap-in'); }
  }
  $$('.showcase').forEach(function (box) {
    var stage = $('.mock-stage', box), more = $('.more', box), buttons = $$('[data-mock]', $('.showcase-list', box));
    buttons.forEach(function (b) {
      b.addEventListener('click', function () {
        buttons.forEach(function (x) { x.classList.toggle('active', x === b); x.setAttribute('aria-selected', x === b ? 'true' : 'false'); });
        mountMock(stage, b.getAttribute('data-mock'));
        if (more) more.setAttribute('href', b.getAttribute('data-href'));
      });
    });
  });
  $$('.hero-tabs').forEach(function (tabs) {
    var stage = $('.mock-stage', tabs.parentNode), buttons = $$('button', tabs), index = 0, timer = null, paused = false;
    var dur = parseFloat(tabs.getAttribute('data-duration')) || 9;
    tabs.style.setProperty('--dur', dur + 's');
    function show(i) {
      index = (i + buttons.length) % buttons.length;
      buttons.forEach(function (b, j) { b.classList.toggle('active', j === index); b.setAttribute('aria-selected', j === index ? 'true' : 'false'); });
      mountMock(stage, buttons[index].getAttribute('data-mock'));
      clearTimeout(timer);
      if (!paused && !reduce) timer = setTimeout(function () { show(index + 1); }, dur * 1000);
    }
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
