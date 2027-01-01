/* Animierte Nachbauten der PLC#-Tools fuer die Produktseite (docs/specs/GitHubLanding.md 3.5).
   Reine Illustration mit erfundenen Beispieldaten im dunklen Theme der Tools. Hat ein Tool echte Ansichten
   (public/media/<Tool>/<Sprache>-<Nr>.png aus tools/ProductShots, Liste in assets/shots.js), zeigt mount() diese statt der Szene.
   Einbinden: <div class="mock-stage" data-mock="QuickScope"></div>; Showcase und Hero rufen PlcMock.mount(el, id) auf. */
(function () {
  'use strict';
  var BASE = document.documentElement.getAttribute('data-base') || '';
  // Szenen und Bildfolgen laufen immer, auch bei reduzierter Bewegung (Nutzer 2026-12-17: Vorfuehrung der Tools, sonst wirkt die
  // Seite starr); nur die Deko der Seite (site.js, site.css) bleibt dann ruhig.

  // ---------- Hilfen ----------
  function ic(n) { return '<svg class="icon" aria-hidden="true"><use href="' + BASE + 'assets/icons.svg#' + n + '"/></svg>'; }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  var KW = 'IF|THEN|ELSIF|ELSE|END_IF|CASE|OF|END_CASE|FOR|TO|DO|END_FOR|RETURN|VAR|VAR_INPUT|VAR_OUTPUT|VAR_GLOBAL|END_VAR|FUNCTION_BLOCK|END_FUNCTION_BLOCK|PROGRAM|END_PROGRAM|AND|OR|NOT|TRUE|FALSE|REGION|END_REGION|AT';
  var TY = 'BOOL|INT|DINT|UINT|REAL|LREAL|TIME|TON|TOF|R_TRIG|STRING|WORD|BYTE|ARRAY|Bool|Int|Time|Real';
  var TOKEN = new RegExp("('[^']*')|(T#[\\w.]+)|\\b(" + TY + ")\\b|\\b(" + KW + ")\\b|(%[IQM][XBWD]?[\\d.*]+)|\\b(\\d+(?:\\.\\d+)?)\\b|(§\\d+§)", 'g');
  // Eine Zeile ST/SCL einfaerben; §n§ sind Platzhalter fuer austauschbare Zahlen
  function hl(line, nums) {
    var m = line.match(/^(.*?)(\/\/.*|\(\*.*)$/);
    var code = m ? m[1] : line, com = m ? m[2] : '';
    var out = esc(code).replace(TOKEN, function (all, str, time, ty, kw, addr, num, ph) {
      if (str) return '<span class="s">' + str + '</span>';
      if (time) return '<span class="n">' + time + '</span>';
      if (ty) return '<span class="t">' + ty + '</span>';
      if (kw) return '<span class="k">' + kw + '</span>';
      if (addr) return '<span class="n">' + addr + '</span>';
      if (num) return '<span class="n">' + num + '</span>';
      var k = ph.replace(/§/g, '');
      return '<span class="n" data-k="' + k + '">' + (nums ? nums[k] : k) + '</span>';
    });
    return out + (com ? '<span class="c">' + esc(com) + '</span>' : '');
  }
  function codeHtml(lines, nums, start) {
    return '<div class="m-code">' + lines.map(function (l, i) { return '<div class="ln"><i>' + ((start || 1) + i) + '</i><span>' + hl(l, nums) + '</span></div>'; }).join('') + '</div>';
  }
  function bar(items) {
    return items.map(function (t) {
      if (t === '|') return '<span class="sp"></span>';
      if (t.input !== undefined) return '<span class="in' + (t.focus ? ' focus' : '') + '">' + ic(t.i || 'Icon.Search') + '<span class="txt">' + esc(t.input) + '</span></span>';
      var cls = 'b' + (t.l ? '' : ' icon-only') + (t.on ? ' on' : '') + (t.cls ? ' ' + t.cls : '');
      return '<span class="' + cls + '"' + (t.id ? ' data-id="' + t.id + '"' : '') + '>' + (t.i ? ic(t.i) : '') + (t.l ? '<span>' + esc(t.l) + '</span>' : '') + '</span>';
    }).join('');
  }
  function win(d, body) {
    return '<div class="mw' + (d.tall ? ' tall' : '') + '" aria-hidden="true"><div class="mw-title">' + ic(d.icon) + '<span>' + esc(d.title) + '</span><span class="host">' + esc(d.host || '') + '</span><span class="dots"><i></i><i></i><i></i></span></div>' +
      (d.tools ? '<div class="mw-tools">' + bar(d.tools) + '</div>' : '') + '<div class="mw-body">' + body + '</div>' +
      (d.status ? '<div class="mw-status">' + d.status + '</div>' : '') + '</div>';
  }
  function table(cols, rows, widths) {
    var head = '<tr>' + cols.map(function (c, i) { return '<th' + (widths ? ' style="width:' + widths[i] + '"' : '') + '>' + c + '</th>'; }).join('') + '</tr>';
    return '<table class="m-table"><thead>' + head + '</thead><tbody>' + rows.map(rowHtml).join('') + '</tbody></table>';
  }
  function rowHtml(r) { return '<tr' + (r.cls ? ' class="' + r.cls + '"' : '') + '>' + r.c.map(function (c) { return '<td' + (typeof c === 'object' && c.cls ? ' class="' + c.cls + '"' : '') + '>' + (typeof c === 'object' ? c.h : esc(c)) + '</td>'; }).join('') + '</tr>'; }
  function pill(text, kind) { return '<span class="m-pill p-' + kind + '">' + esc(text) + '</span>'; }
  function rnd(a, b) { return a + Math.random() * (b - a); }

  // Tempo aller Szenen und Bildfolgen (Nutzer 2026-12-18: schneller, weniger Warten vor Mausbewegung und Klick).
  // Szenen-Wartezeiten und Szenendauer werden mit SPEED multipliziert; die Mausfahrt dauert CURSOR_MS (wie .m-cursor in site.css).
  var SPEED = 0.6, CURSOR_MS = 450;
  // Ablaufsteuerung: wartet nur, solange die Ansicht sichtbar ist; nach unmount laeuft nichts weiter
  function Runner(el) { this.el = el; this.alive = true; this.visible = true; }
  Runner.prototype.wait = function (ms) {
    var self = this;
    return new Promise(function (resolve) {
      function tick() {
        if (!self.alive) return;
        if (!self.visible || document.hidden) { setTimeout(tick, 300); return; }
        resolve();
      }
      setTimeout(tick, ms * SPEED);
    });
  };
  Runner.prototype.q = function (s) { return this.el.querySelector(s); };
  Runner.prototype.qa = function (s) { return Array.prototype.slice.call(this.el.querySelectorAll(s)); };
  Runner.prototype.type = function (target, text, speed) {
    var self = this, i = 0;
    target.textContent = '';
    return new Promise(function (resolve) {
      (function next() {
        if (!self.alive) return;
        if (i > text.length) { resolve(); return; }
        target.textContent = text.slice(0, i++);
        self.wait(speed || 70).then(next);
      })();
    });
  };
  // Mauszeiger innerhalb der Ansicht
  Runner.prototype.cursor = function () {
    var body = this.q('.mw-body');
    var c = body.querySelector('.m-cursor');
    if (!c) { c = document.createElement('div'); c.className = 'm-cursor'; c.style.left = '85%'; c.style.top = '85%'; body.appendChild(c); }
    return c;
  };
  // Lage von el in der Ansicht in deren CSS-Pixeln, auch wenn die Ansicht per zoom vergroessert ist (--mz, breite Seiten)
  function relRect(body, el) {
    var br = body.getBoundingClientRect(), tr = el.getBoundingClientRect(), k = (body.offsetWidth && br.width / body.offsetWidth) || 1;
    return { left: (tr.left - br.left) / k, top: (tr.top - br.top) / k, width: tr.width / k, height: tr.height / k };
  }
  Runner.prototype.moveTo = function (target, dx, dy) {
    var c = this.cursor(), t = relRect(this.q('.mw-body'), target);
    c.style.left = (t.left + (dx === undefined ? Math.min(40, t.width / 2) : dx)) + 'px';
    c.style.top = (t.top + (dy === undefined ? t.height / 2 : dy)) + 'px';
    // Klick direkt nach dem Ankommen
    return this.wait((CURSOR_MS + 30) / SPEED);
  };
  Runner.prototype.click = function () {
    var c = this.cursor();
    c.classList.remove('click'); void c.offsetWidth; c.classList.add('click');
    return this.wait(220);
  };
  function toast(r, html, ms) {
    var t = r.q('.m-toast');
    if (!t) { t = document.createElement('div'); t.className = 'm-toast'; r.q('.mw-body').appendChild(t); }
    t.innerHTML = ic('Icon.Check') + '<span>' + html + '</span>';
    t.classList.add('show');
    return r.wait(ms || 1800).then(function () { t.classList.remove('show'); });
  }
  function flash(el) { if (!el) return; el.classList.remove('flash'); void el.offsetWidth; el.classList.add('flash'); }
  var LANG = (document.documentElement.lang || 'en').slice(0, 2);
  var KEYNAMES = LANG === 'de' ? { Ctrl: 'Strg', Shift: 'Umschalt', Enter: 'Eingabe' } : {};
  // Tastenkuerzel unten in der Ansicht einblenden: Tasten nacheinander druecken, halten, loslassen (Ausloeser einer Funktion)
  function keys(r, combo, hold) {
    var body = r.q('.mw-body'), k = body.querySelector('.m-key');
    if (!k) { k = document.createElement('div'); k.className = 'm-key'; body.appendChild(k); }
    k.innerHTML = combo.map(function (c) { return '<kbd>' + esc(KEYNAMES[c] || c) + '</kbd>'; }).join('<span>+</span>');
    var kbd = Array.prototype.slice.call(k.querySelectorAll('kbd')), i = 0;
    k.classList.add('show');
    function press() { if (i >= kbd.length) return r.wait(hold || 650); kbd[i++].classList.add('down'); return r.wait(170).then(press); }
    return r.wait(300).then(press).then(function () {
      kbd.forEach(function (x) { x.classList.remove('down'); });
      r.wait(900).then(function () { k.classList.remove('show'); });
    });
  }
  // Schreibmarke ans Ende einer Codezeile setzen (vorherige entfernen)
  function caretAt(r, ln) {
    r.qa('.caret').forEach(function (c) { c.remove(); });
    if (ln) ln.querySelector('span').insertAdjacentHTML('beforeend', '<span class="caret"></span>');
  }
  // Kleines Fenster am Cursor (Vervollstaendigung, Snippets, Querverweise): rows = [[icon, text, rechts]]
  function popRows(rows, on) {
    return rows.map(function (x, i) { return '<div class="m-row' + (i === on ? ' on' : '') + '">' + ic(x[0]) + '<span>' + x[1] + '</span>' + (x[2] ? '<span class="r">' + x[2] + '</span>' : '') + '</div>'; }).join('');
  }

  // ---------- Szenen ----------
  var S = {};
  // Mehrere Ansichten je Tool (Nutzer 2026-12-17), Eintraege unten vor "Einhaengen"
  var V = {};

  // QuickCommand: alle Tastenkuerzel von PLC# und wo sie gelten (Nutzer 2026-12-18: Liste statt Wiederholung von Case-Of Refresh).
  // Spalten v = Visual Studio, x = TwinCAT XAE (beide VSIX), t = TIA Portal (QuickCommand der Companion), c = Companion und jedes andere
  // Programm (globale Kuerzel der Companion); Stand des Codes, Luecken siehe docs/specs/GitHubLanding.md
  var QC_DE = LANG === 'de';
  var QC_ROWS = [['R', 'Renumber step chain', 'Schrittkette nummerieren', 'vxt'], ['F', 'Format ST/SCL', 'ST/SCL formatieren', 'vxt'],
    ['K', 'Comment lines in/out', 'Zeilen aus-/einkommentieren', 't'], ['X', 'Cross references', 'Querverweise', 't'],
    ['#', 'Insert snippet', 'Snippet einfügen', 'vxtc'], ['C', 'Selection as snippet', 'Markierung als Snippet', 'vxtc'],
    ['Q', 'QuickSearch', 'QuickSearch', 'vx'], ['M', 'MiniScope', 'MiniScope', 'vxtc'], ['D', 'QuickDashboard widget', 'QuickDashboard-Widget', 'vxtc'],
    ['A', 'AI chat at the cursor', 'AI-Chat am Cursor', 'vxtc']];
  S.TextTransform = {
    d: { title: QC_DE ? 'QuickCommand – Tastenkürzel' : 'QuickCommand – hotkeys', icon: 'Icon.LetterCase', host: 'PLC#',
      status: '<span>' + (QC_DE ? 'Strg+Alt+Umschalt + Taste · jedes Kürzel änderbar' : 'Ctrl+Alt+Shift + key · every hotkey can be changed') + '</span><span class="ok">' + (QC_DE ? 'TIA ohne Openness' : 'TIA without Openness') + '</span>' },
    dur: 22000,
    body: function () {
      var mark = function (on) { return '<td class="qc-' + (on ? 'y">' + ic('Icon.Check') : 'n">–') + '</td>'; };
      return '<table class="m-table qc"><thead><tr><th style="width:17%">' + (QC_DE ? 'Kürzel' : 'Hotkey') + '</th><th>' + (QC_DE ? 'Funktion' : 'Function') + '</th>' +
        ['VS', 'XAE', 'TIA', 'Companion'].map(function (h) { return '<th class="qc-h">' + h + '</th>'; }).join('') + '</tr></thead><tbody>' +
        QC_ROWS.map(function (x) {
          return '<tr><td><kbd class="qc-k">' + esc(x[0]) + '</kbd></td><td>' + esc(QC_DE ? x[2] : x[1]) + '</td>' + mark(x[3].indexOf('v') >= 0) + mark(x[3].indexOf('x') >= 0) +
            mark(x[3].indexOf('t') >= 0) + mark(x[3].indexOf('c') >= 0) + '</tr>';
        }).join('') + '</tbody></table>';
    },
    run: async function (r) {
      var rows = r.qa('.qc tbody tr');
      while (r.alive) {
        for (var i = 0; i < rows.length && r.alive; i++) {
          rows[i].classList.add('sel');
          await keys(r, ['Ctrl', 'Alt', 'Shift', QC_ROWS[i][0]], 450);
          await r.wait(700);
          rows[i].classList.remove('sel');
        }
      }
    }
  };

  // ST/SCL-Formatierer: wilder Code, Schreibmarke, Strg+Alt+Umschalt+F im Editor von TIA bzw. XAE (Nutzer 2026-12-17: nur das Kuerzel)
  function formatScene(d, messy, clean) {
    return {
      d: d, dur: 8000,
      body: function () { return '<div class="fmt">' + codeHtml(messy) + '</div>'; },
      run: async function (r) {
        while (r.alive) {
          r.q('.fmt').innerHTML = codeHtml(messy);
          r.q('#fmtstate').textContent = 'Unformatted';
          await r.wait(1400);
          var ln = r.qa('.ln');
          await r.moveTo(ln[3], 150, 10); await r.click();
          caretAt(r, ln[3]);
          await r.wait(250);
          await keys(r, ['Ctrl', 'Alt', 'Shift', 'F'], 250);
          r.q('.fmt').innerHTML = codeHtml(clean);
          ln = r.qa('.ln');
          for (var i = 0; i < ln.length; i++) { ln[i].classList.add('add', 'hl'); await r.wait(35); }
          r.q('#fmtstate').innerHTML = '<span class="ok">Formatted in 4 ms</span>';
          await r.wait(800);
          ln.forEach(function (l) { l.classList.remove('hl'); });
          await r.wait(2600);
        }
      }
    };
  }
  S.StFormatter = formatScene({ title: 'FB_Conveyor [FB2] – SCL', icon: 'Icon.AlignLeft', host: 'TIA Portal + Companion', status: '<span>TIA Portal · Companion hotkeys</span><span id="fmtstate">Unformatted</span>' },
    ['if #bRun and not #bError then #nSpeed:=#nSpeed+1;', '      #bMotor:=true;', ' elsif #bStop    then', '#bMotor :=false ;#nSpeed:=0;', '          end_if;', '#fbTimer(IN:=#bMotor,PT:=t#2s);',
      'case #nStep of 10:#bValve:=TRUE;  20 : #bValve:=false;', '   end_case;'],
    ['IF #bRun AND NOT #bError THEN', '    #nSpeed := #nSpeed + 1;', '    #bMotor := TRUE;', 'ELSIF #bStop THEN', '    #bMotor := FALSE;', '    #nSpeed := 0;', 'END_IF;', '#fbTimer(IN := #bMotor, PT := T#2S);',
      'CASE #nStep OF', '    10: #bValve := TRUE;', '    20: #bValve := FALSE;', 'END_CASE;']);
  S.StFormatterXae = formatScene({ title: 'FB_Conveyor.TcPOU', icon: 'Icon.AlignLeft', host: 'TwinCAT XAE', status: '<span>ST · TwinCAT 3</span><span id="fmtstate">Unformatted</span>' },
    ['if bRun and not bError then nSpeed:=nSpeed+1;', '      bMotor:=true;', ' elsif bStop    then', 'bMotor :=false ;nSpeed:=0;', '          end_if', 'FOR i:=1 to 10 do aBuf[i]:=0;end_for', 'fbTimer(IN:=bMotor,PT:=t#2s);'],
    ['IF bRun AND NOT bError THEN', '    nSpeed := nSpeed + 1;', '    bMotor := TRUE;', 'ELSIF bStop THEN', '    bMotor := FALSE;', '    nSpeed := 0;', 'END_IF', 'FOR i := 1 TO 10 DO', '    aBuf[i] := 0;', 'END_FOR',
      'fbTimer(IN := bMotor, PT := T#2S);']);

  S.LineIdCleaner = {
    d: { title: 'Pending changes – Git', icon: 'Icon.Eraser', host: 'Visual Studio', tools: [{ i: 'Icon.Eraser', l: 'Clean LineIds', id: 'go' }, { l: 'On save', on: true }, '|', { i: 'Icon.Refresh' }], status: '<span id="lid">3 files changed</span>' },
    lines: ['<POU Name="FB_Station" Id="{4f1a…}">', '  <Implementation>', '    <ST><![CDATA[nStep := 20;]]></ST>', '  </Implementation>', '  <LineIds Name="FB_Station">', '    <LineId Id="3" Count="0" />', '    <LineId Id="2" Count="4" />', '  </LineIds>', '  <LineIds Name="FB_Station.Run">', '    <LineId Id="9" Count="0" />', '  </LineIds>', '</POU>'],
    body: function () {
      return '<div class="m-code">' + this.lines.map(function (l, i) { return '<div class="ln' + (/LineId/.test(l) ? ' lid' : '') + '"><i>' + (i + 1) + '</i><span class="' + (/LineId/.test(l) ? 'c' : 'v') + '">' + esc(l) + '</span></div>'; }).join('') + '</div>';
    },
    run: async function (r) {
      while (r.alive) {
        r.q('.mw-body').innerHTML = S.LineIdCleaner.body();
        r.q('#lid').textContent = '3 files changed · only LineIds';
        await r.wait(1600);
        var lid = r.qa('.ln.lid');
        lid.forEach(function (l) { l.classList.add('del'); });
        r.q('[data-id="go"]').classList.add('on');
        await r.wait(1100);
        lid.forEach(function (l) { l.classList.add('gone'); });
        await r.wait(450);
        lid.forEach(function (l) { l.style.display = 'none'; });
        r.q('[data-id="go"]').classList.remove('on');
        r.q('#lid').innerHTML = '<span class="ok">0 files changed – Git diff clean</span>';
        await toast(r, '2 LineIds blocks removed');
        await r.wait(1500);
      }
    }
  };

  var pouTools = [{ i: 'Icon.FolderOpen' }, { i: 'Icon.Save' }, '|', { input: 'Find in POU', i: 'Icon.Search' }, { i: 'Icon.LayoutStacked', id: 'tb' }, { i: 'Icon.LayoutSide', id: 'sbs' }, { i: 'Icon.Online', l: 'Online', id: 'on' }];
  var pouDecl = ['FUNCTION_BLOCK FB_Station', 'VAR_INPUT', '    bStart   : BOOL;', '    tDelay   : TIME := T#2S;', 'END_VAR', 'VAR', '    nStep    : INT;', '    bClamp   : BOOL;', '    fbTimer  : TON;', '    fbTrig   : R_TRIG;', 'END_VAR'];

  // Vervollstaendigung: Namen beim Tippen, nach dem Punkt die Elemente (fbTimer. -> IN, PT, Q, ET)
  S.PouIntelli = {
    d: { title: 'FB_Station.TcPOU – ' + (DE ? 'Baustein-Editor' : 'POU Editor'), icon: 'Icon.Edit', host: 'Companion', tall: true, tools: pouTools, status: '<span>PLC_Station · TwinCAT 3.1</span><span>' + (DE ? 'Strg+Leertaste · Tab/Enter übernimmt' : 'Ctrl+Space · Tab/Enter accepts') + '</span>' }, dur: 15000,
    body: function () { return codeHtml(pouDecl.concat(['', 'fbTimer(IN := nStep = 20, PT := tDelay);', '', ''])) + '<div class="m-pop" id="pop"></div>'; },
    run: async function (r) {
      var names = [['Icon.Box', 'fbTimer', 'TON'], ['Icon.Box', 'fbTrig', 'R_TRIG'], ['Icon.Code', 'FB_Station', 'FUNCTION_BLOCK']];
      var members = [['Icon.Box', 'IN', 'BOOL'], ['Icon.Box', 'PT', 'TIME'], ['Icon.Box', 'Q', 'BOOL'], ['Icon.Box', 'ET', 'TIME']];
      while (r.alive) {
        r.q('.mw-body').innerHTML = S.PouIntelli.body();
        var ln = r.qa('.ln'), line = ln[13], span = line.querySelector('span'), pop = r.q('#pop'), text = '';
        function put(t) { text = t; span.innerHTML = hl(t) + '<span class="caret"></span>'; }
        function popAt(rows, on) {
          pop.innerHTML = popRows(rows, on);
          // Unten zu wenig Platz: ueber der Zeile oeffnen (wie im Editor)
          var below = line.offsetTop + 22, room = r.q('.mw-body').clientHeight - below;
          pop.style.left = (50 + text.length * 7.6) + 'px'; pop.style.top = (pop.offsetHeight > room ? line.offsetTop - pop.offsetHeight - 2 : below) + 'px';
          pop.classList.add('show');
        }
        await r.wait(1200);
        await r.moveTo(line, 60, 10); await r.click();
        put('');
        await r.wait(500);
        var typed = 'IF fbT';
        for (var i = 1; i <= typed.length; i++) {
          put(typed.slice(0, i));
          if (i >= 5) popAt(names.filter(function (n) { return n[1].toLowerCase().indexOf(typed.slice(3, i).toLowerCase()) === 0; }), 0);
          await r.wait(260);
        }
        await r.wait(1300);
        await keys(r, ['Tab'], 300);
        pop.classList.remove('show');
        put('IF fbTimer');
        await r.wait(700);
        put('IF fbTimer.');
        popAt(members, 0);
        await r.wait(1500);
        popAt(members, 1); await r.wait(500);
        popAt(members, 2); await r.wait(1100);
        await keys(r, ['Enter'], 300);
        pop.classList.remove('show');
        put('IF fbTimer.Q');
        await r.wait(500);
        var rest = ' THEN';
        for (var j = 1; j <= rest.length; j++) { put('IF fbTimer.Q' + rest.slice(0, j)); await r.wait(120); }
        ln[14].querySelector('span').innerHTML = hl('    nStep := 30;');
        ln[14].classList.add('add');
        span.innerHTML = hl(text);
        await r.wait(3600);
      }
    }
  };

  // Snippet per Drag & Drop in den Editor von TwinCAT XAE (Tool-Fenster angedockt), ruhiger als zuvor (Nutzer 2026-12-17)
  S.CodeSnippets = {
    d: { title: 'MAIN.TcPOU', icon: 'Icon.Code', host: 'TwinCAT XAE', tools: [{ input: 'Filter snippets', i: 'Icon.Search' }, { i: 'Icon.Plus' }, { i: 'Icon.FolderAdd' }], status: '<span>CodeSnippets · 8 snippets · 4 folders</span>' }, dur: 12000,
    body: function () {
      var list = [['Icon.Folder', 'SCL / ST', 0], ['Icon.Code', 'Edge detection', 1], ['Icon.Code', 'Timeout monitoring', 1, 'drag'], ['Icon.Code', 'Step chain skeleton', 1], ['Icon.Folder', 'C#', 0], ['Icon.Code', 'ADS read', 1], ['Icon.Folder', 'XML', 0], ['Icon.Code', 'Task configuration', 1], ['Icon.Folder', 'TIA – LAD/FBD', 0], ['Icon.Code', 'Door warning lamp', 1]];
      return '<div class="m-split"><div><div class="m-list">' + list.map(function (x) { return '<div class="m-row' + (x[3] ? ' src' : '') + '" style="padding-left:' + (10 + x[2] * 16) + 'px">' + ic(x[0]) + '<span>' + x[1] + '</span></div>'; }).join('') +
        '</div></div><div class="m-ed">' + codeHtml(['PROGRAM MAIN', 'VAR', '    nStep     : INT;', '    bClamped  : BOOL;', '    tTimeout  : TON;', 'END_VAR', '', '']) + '</div></div>';
    },
    run: async function (r) {
      var insert = ['tTimeout(IN := nStep = 20 AND NOT bClamped, PT := T#5S);', 'IF tTimeout.Q THEN', '    nStep := 900; // clamp timeout', 'END_IF'];
      while (r.alive) {
        r.q('.mw-body').innerHTML = S.CodeSnippets.body();
        await r.wait(1600);
        var src = r.q('.m-row.src');
        await r.moveTo(src, 40);
        src.classList.add('sel');
        await r.click();
        await r.wait(500);
        var body = r.q('.mw-body'), drag = document.createElement('div');
        drag.className = 'm-drag'; drag.textContent = 'Timeout monitoring';
        drag.style.left = (src.offsetLeft + 30) + 'px'; drag.style.top = src.offsetTop + 'px';
        body.appendChild(drag);
        var target = r.qa('.m-ed .ln')[7];
        await r.wait(120);
        var tr = relRect(body, target);
        drag.style.left = (tr.left + 60) + 'px'; drag.style.top = tr.top + 'px';
        await r.moveTo(target, 70, 10);
        await r.wait(400);
        drag.style.opacity = '0';
        target.remove();
        var code = r.q('.m-ed .m-code');
        for (var i = 0; i < insert.length; i++) {
          var div = document.createElement('div'); div.className = 'ln add hl';
          div.innerHTML = '<i>' + (8 + i) + '</i><span>' + hl(insert[i]) + '</span>';
          code.appendChild(div);
          await r.wait(180);
        }
        src.classList.remove('sel');
        await r.wait(4200);
      }
    }
  };

  // Strg+Alt+Umschalt+# am Cursor: das echte Auswahlfenster der Companion (Bilder SnippetPicker), Enter fuegt ein (TIA Portal)
  S.SnipKey = {
    d: { title: 'FB_Station [FB1] – SCL', icon: 'Icon.Code', host: 'TIA Portal + Companion', status: '<span>TIA Portal · Companion hotkeys</span><span id="sk">Ready</span>' }, dur: 13000,
    lines: ['REGION Clamp', '    #bClamp := #nStep = 20;', 'END_REGION', '', '', '', '', '', '', '', 'REGION Outputs', '    "Q_Clamp" := #bClamp;', 'END_REGION'],
    body: function () { return codeHtml(this.lines) + pickerHtml([1, 2]); },
    run: async function (r) {
      var self = S.SnipKey;
      while (r.alive) {
        r.q('.mw-body').innerHTML = self.body();
        var ln = r.qa('.ln'), pick = r.q('#pick');
        r.q('#sk').textContent = 'Ready';
        await r.wait(1400);
        await r.moveTo(ln[3], 60, 10); await r.click();
        caretAt(r, ln[3]);
        await r.wait(600);
        await keys(r, ['Ctrl', 'Alt', 'Shift', '#']);
        pick.style.left = '56px'; pick.style.top = (relTop(r, ln[3]) + 20) + 'px';
        pickerShow(r, 1);
        await r.wait(2000);
        // Tippen „time“ filtert auf den Snippet mit Kuerzel timeout
        pickerShow(r, 2);
        await r.wait(2000);
        await keys(r, ['Enter'], 300);
        pick.classList.remove('show');
        caretAt(r, null);
        for (var j = 0; j < SNIP_TIMEOUT.length; j++) { ln[3 + j].querySelector('span').innerHTML = hl(SNIP_TIMEOUT[j]); ln[3 + j].classList.add('add', 'hl'); await r.wait(140); }
        r.q('#sk').innerHTML = '<span class="ok">Snippet inserted</span>';
        await r.wait(1400);
        ln.forEach(function (l) { l.classList.remove('hl'); });
        await r.wait(3000);
      }
    }
  };

  S.CodeCompare = {
    d: { title: 'Code Compare – Site ↔ Office', icon: 'Icon.Exchange', host: 'Companion', tools: [{ i: 'Icon.FolderOpen', l: 'Machine (site)' }, { i: 'Icon.Exchange' }, { i: 'Icon.FolderOpen', l: 'Office' }, '|', { l: 'Changed only', on: true }], status: '<span>48 POUs · <span class="warn">3 changed</span> · 1 only on site</span>' },
    body: function () {
      var rows = [['FB_Station', 'Changed', 'warn'], ['FB_Conveyor', 'Equal', 'mute'], ['FB_Drill', 'Changed', 'warn'], ['FC_Scale', 'Only site', 'acc']];
      return '<div class="m-split"><div><div class="m-list">' + rows.map(function (x) { return '<div class="m-row">' + ic('Icon.File') + '<span>' + x[0] + '</span><span class="r">' + pill(x[1], x[2]) + '</span></div>'; }).join('') + '</div></div><div class="diff"></div></div>';
    },
    run: async function (r) {
      var left = ['IF bClamped THEN', '    nStep := 30;', 'END_IF', 'tDrill(IN := bDrill, PT := T#3S);'];
      var right = ['IF bClamped AND bDoorClosed THEN', '    nStep := 30;', 'END_IF', 'tDrill(IN := bDrill, PT := T#3500MS);'];
      while (r.alive) {
        r.q('.mw-body').innerHTML = S.CodeCompare.body();
        var rows = r.qa('.m-row');
        await r.wait(900);
        await r.moveTo(rows[0]); await r.click(); rows[0].classList.add('sel');
        var diff = r.q('.diff');
        diff.innerHTML = '<div class="m-pane-title">Site</div>' + codeHtml(left, null, 34) + '<div class="m-pane-title">Office</div>' + codeHtml(right, null, 34);
        var blocks = diff.querySelectorAll('.m-code');
        [0, 3].forEach(function (i) { blocks[0].children[i].classList.add('del'); blocks[1].children[i].classList.add('hl'); });
        await r.wait(3200);
        rows[0].classList.remove('sel');
        await r.moveTo(rows[2]); await r.click(); rows[2].classList.add('sel');
        diff.innerHTML = '<div class="m-pane-title">Site</div>' + codeHtml(['bDrill := nStep = 30;', 'bCool  := bDrill;'], null, 12) + '<div class="m-pane-title">Office</div>' + codeHtml(['bDrill := nStep = 30;'], null, 12);
        diff.querySelectorAll('.m-code')[0].children[1].classList.add('del');
        await r.wait(2800);
      }
    }
  };

  S.BlockDoc = {
    d: { title: 'Create documentation', icon: 'Icon.FileText', host: 'Companion', tools: [{ i: 'Icon.FolderOpen', l: 'PLC_Station' }, '|', { l: 'Markdown' }, { l: 'HTML', on: true }, { i: 'Icon.Export', l: 'Export', id: 'exp' }] },
    body: function () {
      var blocks = ['FB_Station', 'FB_Conveyor', 'FB_Drill', 'GVL_IO'];
      return '<div class="m-split"><div><div class="m-list">' + blocks.map(function (b) { return '<div class="m-row">' + ic('Icon.Square') + '<span>' + b + '</span></div>'; }).join('') + '</div></div><div class="prev" style="padding:12px 14px"></div></div>';
    },
    run: async function (r) {
      var parts = ['<div style="font-size:16px;font-weight:700;margin-bottom:6px">FB_Station</div>', '<div style="color:#9a9aa0;margin-bottom:8px">Clamps, drills and releases a part.</div>',
        table(['Name', 'Type', 'Comment'], [{ c: ['bStart', 'BOOL', 'Start request'] }, { c: ['tDelay', 'TIME', 'Clamp delay'] }, { c: ['bDone', 'BOOL', 'Cycle done'] }]),
        '<div style="margin-top:10px;font-weight:600">Step chain nStep</div>', '<div style="color:#9a9aa0">10 Wait → 20 Clamp → 30 Drill → 40 Release</div>'];
      while (r.alive) {
        r.q('.mw-body').innerHTML = S.BlockDoc.body();
        var rows = r.qa('.m-row');
        for (var i = 0; i < 3; i++) { rows[i].querySelector('use').setAttribute('href', BASE + 'assets/icons.svg#Icon.Checkbox'); rows[i].classList.add('sel'); await r.wait(350); rows[i].classList.remove('sel'); }
        var prev = r.q('.prev');
        for (var j = 0; j < parts.length; j++) { var div = document.createElement('div'); div.className = 'm-row enter'; div.style.cssText = 'height:auto;padding:0;display:block;white-space:normal'; div.innerHTML = parts[j]; prev.appendChild(div); await r.wait(380); }
        r.q('[data-id="exp"]').classList.add('on');
        await toast(r, 'Documentation.html – 3 blocks');
        r.q('[data-id="exp"]').classList.remove('on');
        await r.wait(1200);
      }
    }
  };

  // Baum-Szene (Solution Explorer, Bibliotheken, TIA Explorer)
  function treeHtml(nodes) {
    return '<div class="m-list">' + nodes.map(function (n, i) {
      return '<div class="m-row' + (n.d > 0 ? ' hidden' : '') + '" data-d="' + n.d + '" data-i="' + i + '" style="padding-left:' + (8 + n.d * 16) + 'px"><span class="tw">' + (n.k ? '›' : '') + '</span>' + ic(n.i) + '<span>' + esc(n.t) + '</span>' + (n.r ? '<span class="r">' + n.r + '</span>' : '') + '</div>';
    }).join('') + '</div>';
  }
  async function expandTree(r, delay) {
    var rows = r.qa('.m-row');
    for (var i = 0; i < rows.length && r.alive; i++) {
      if (!rows[i].classList.contains('hidden')) continue;
      var tw = rows[i - 1] && rows[i - 1].querySelector('.tw');
      for (var p = i - 1; p >= 0; p--) { if (+rows[p].getAttribute('data-d') < +rows[i].getAttribute('data-d')) { var t = rows[p].querySelector('.tw'); if (t) t.classList.add('open'); break; } }
      rows[i].classList.remove('hidden'); rows[i].classList.add('enter');
      await r.wait(delay || 170);
    }
    return rows;
  }
  S.TiaExplorer = {
    d: { title: 'TIA Portal Explorer', icon: 'Icon.Cpu', host: 'Visual Studio', tools: [{ i: 'Icon.Online', l: 'TIA Portal', on: true }, { input: 'Filter blocks', i: 'Icon.Search' }, '|', { i: 'Icon.Bolt', l: 'Apply', cls: 'write', id: 'w' }], status: '<span>Line3_Infeed · PLC_1</span><span id="ts">Connected</span>' },
    nodes: [{ d: 0, i: 'Icon.Cpu', t: 'PLC_1 [CPU 1516-3 PN/DP]', k: 1 }, { d: 1, i: 'Icon.Folder', t: 'Program blocks', k: 1 }, { d: 2, i: 'Icon.File', t: 'Main [OB1]' }, { d: 2, i: 'Icon.File', t: 'FB_Conveyor [FB10]' }, { d: 2, i: 'Icon.Table', t: 'DB_Settings [DB5]' }, { d: 1, i: 'Icon.Folder', t: 'PLC data types' }, { d: 1, i: 'Icon.Folder', t: 'PLC tags' }],
    body: function () { return '<div class="m-split"><div>' + treeHtml(this.nodes) + '</div><div class="m-ed"></div></div>'; },
    run: async function (r) {
      while (r.alive) {
        r.q('.mw-body').innerHTML = S.TiaExplorer.body();
        r.q('[data-id="w"]').classList.remove('pending'); r.q('#ts').textContent = 'Connected';
        var rows = await expandTree(r, 160);
        await r.moveTo(rows[3]); await r.click(); rows[3].classList.add('sel');
        r.q('.m-ed').innerHTML = codeHtml(['IF #enable AND NOT #fault THEN', '    #speed := #setpoint;', 'ELSE', '    #speed := 0.0;', 'END_IF;', '']);
        await r.wait(1200);
        var last = r.qa('.m-ed .ln')[5].querySelector('span');
        await r.type(last, '#running := #speed > 0.0;', 45);
        last.innerHTML = hl('#running := #speed > 0.0;');
        r.q('[data-id="w"]').classList.add('pending'); r.q('#ts').innerHTML = '<span class="warn">1 change pending</span>';
        await r.wait(2400);
      }
    }
  };
  S.LibraryInventory = {
    d: { title: 'Library Inventory', icon: 'Icon.Books', host: 'Visual Studio', tools: [{ i: 'Icon.Refresh', l: 'Scan' }, { input: 'Filter libraries', i: 'Icon.Filter' }, '|', { l: 'Differences only' }], status: '<span>2 projects · 18 libraries</span><span class="warn" id="li"></span>' },
    rows: [['Tc2_Standard', '3.4.5.0', '3.4.5.0', 'Equal', 'ok'], ['Tc2_MC2', '3.3.52.0', '3.3.48.0', 'Different', 'warn'], ['Tc3_EventLogger', '3.1.30.0', '–', 'Newer installed', 'acc'], ['Tc2_EtherCAT', '3.3.17.0', '3.3.17.0', 'Equal', 'ok'], ['Lib_Machine', '1.4.0', '1.2.1', 'Not installed', 'err'], ['Tc2_Utilities', '3.3.59.0', '3.3.59.0', 'Equal', 'ok']],
    body: function () { return table(['Library', 'PLC_Station', 'PLC_Robot', 'State'], [], ['34%', '22%', '22%', '22%']); },
    run: async function (r) {
      while (r.alive) {
        r.q('.mw-body').innerHTML = S.LibraryInventory.body();
        var tb = r.q('tbody'); r.q('#li').textContent = '';
        for (var i = 0; i < S.LibraryInventory.rows.length && r.alive; i++) {
          var x = S.LibraryInventory.rows[i];
          tb.insertAdjacentHTML('beforeend', rowHtml({ cls: 'enter', c: [{ h: ic('Icon.Books') + ' ' + esc(x[0]) }, { h: esc(x[1]), cls: 'num' }, { h: esc(x[2]), cls: 'num' }, { h: pill(x[3], x[4]) }] }));
          await r.wait(260);
        }
        r.q('#li').textContent = '3 differences';
        await r.wait(3800);
      }
    }
  };

  // RegionExplorer angedockt neben dem Editor (echtes Panel, Bilder RegionPanel je gewaehltem Knoten): Klick springt zur Stelle
  S.RegionExplorer = {
    d: { title: 'FB_Station.TcPOU', icon: 'Icon.ListTree', host: 'Visual Studio / XAE', tall: true, status: '<span>RegionExplorer · FB_Station · 5 regions · 1 step chain</span>' }, dur: 15000,
    lines: ['{region "Eingänge"}', 'bStart := xButtonStart AND NOT xEmergency;', 'bReset := xButtonReset;', '{endregion}', '', '{region "Ablauf"}', '    {region "Schrittkette Greifer"}', '    CASE nStep OF',
      '        0: // Grundstellung', '            IF bStart THEN nStep := 10; END_IF', '        10: // Greifer öffnen', '            bGripperOpen := TRUE;', '            IF bGripperIsOpen THEN nStep := 20; END_IF',
      '        20: // Teil greifen', '            bGripperOpen := FALSE;', '            IF bPartGripped THEN nStep := 0; END_IF', '    END_CASE', '    {endregion}', '{endregion}', '',
      '{region "Ausgänge"}', 'qGripper := bGripperOpen;', '', '{region "Meldungen"}', 'bAlarm := tTimeout.Q;'],
    // [Bild, x %, y % (ShotKit.Mark), Zeile]
    jumps: [[7, 62, 53.9, 11], [9, 53, 65.2, 21], [2, 53, 25.7, 1], [8, 62, 59.6, 14]],
    body: function () {
      var imgs = '';
      for (var k = 1; k <= 10; k++) { var u = shot('RegionPanel', k); if (u) imgs += '<img src="' + u + '" data-k="' + k + '"' + (k === 1 ? ' class="on"' : '') + ' alt="">'; }
      return '<div class="rx"><div class="m-ed"><div class="scr">' + codeHtml(this.lines) + '</div></div><div class="rx-panel">' + imgs + '</div></div>';
    },
    run: async function (r) {
      var self = S.RegionExplorer;
      while (r.alive) {
        r.q('.mw-body').innerHTML = self.body();
        var panel = r.q('.rx-panel'), lines = r.qa('.m-ed .ln');
        await r.wait(1400);
        for (var j = 0; j < self.jumps.length && r.alive; j++) {
          var p = self.jumps[j];
          await r.moveTo(panel, panel.offsetWidth * (p[1] - 22) / 100, panel.offsetHeight * p[2] / 100);
          await r.click();
          r.qa('.rx-panel img').forEach(function (img) { img.classList.toggle('on', +img.getAttribute('data-k') === p[0]); });
          lines.forEach(function (x) { x.classList.remove('sel'); });
          var line = lines[p[3] - 1];
          r.q('.scr').style.transform = 'translateY(' + (-Math.max(0, line.offsetTop - 70)) + 'px)';
          line.classList.add('sel');
          await r.wait(2600);
        }
      }
    }
  };

  S.StepChainViewer = {
    d: { title: 'StepChain Diagnostics', icon: 'Icon.ListCheck', host: 'Visual Studio', tools: [{ i: 'Icon.Online', l: 'Online', on: true }, { i: 'Icon.Record', l: 'Record' }, '|', { input: 'FB_Station.nStep', i: 'Icon.Search' }], status: '<span>FB_Station · ADS 851</span><span class="warn">1 dead step</span>' },
    steps: [['10', 'Wait for start'], ['20', 'Clamp part'], ['30', 'Drill'], ['35', 'Cool down'], ['40', 'Release']],
    body: function () {
      return '<div class="m-list">' + '<div class="m-row">' + ic('Icon.ListCheck') + '<b>CASE nStep</b><span class="r">Cycle <b id="cyc" style="font-family:var(--mono)">0.00 s</b></span></div>' +
        this.steps.map(function (s, i) { return '<div class="m-row st" style="padding-left:26px">' + ic('Icon.AngleRight') + '<span style="font-family:var(--mono);width:26px">' + s[0] + '</span><span>' + s[1] + '</span><span class="r">' + (i === 3 ? pill('Unreachable', 'warn') : '<span class="t" style="font-family:var(--mono)">–</span>') + '</span></div>'; }).join('') +
        '<div class="m-row" style="padding-left:44px;color:#9a9aa0">' + ic('Icon.ArrowRight') + 'Jump 30 → 40 when tDrill.Q</div></div>';
    },
    run: async function (r) {
      var order = [0, 1, 2, 4], times = [0.42, 1.18, 2.35, 0.61];
      while (r.alive) {
        r.q('.mw-body').innerHTML = S.StepChainViewer.body();
        var rows = r.qa('.m-row.st'), total = 0;
        for (var k = 0; k < order.length && r.alive; k++) {
          var row = rows[order[k]], t = row.querySelector('.t');
          row.classList.add('sel');
          var start = Date.now(), span = times[k] * 1000;
          while (Date.now() - start < span && r.alive) { t.textContent = ((Date.now() - start) / 1000).toFixed(2) + ' s'; r.q('#cyc').textContent = (total + (Date.now() - start) / 1000).toFixed(2) + ' s'; await r.wait(60); }
          total += times[k]; t.textContent = times[k].toFixed(2) + ' s';
          row.classList.remove('sel');
        }
        await r.wait(2200);
      }
    }
  };

  // Tabellen mit Live-Werten
  S.WatchTable = {
    d: { title: 'WatchTable – Commissioning', icon: 'Icon.Eye', host: 'Companion', tools: [{ i: 'Icon.Online', l: 'Online', on: true }, { i: 'Icon.Bolt', l: 'Write', cls: 'write', id: 'w' }, '|', { input: 'Filter', i: 'Icon.Filter' }], status: '<span>PLC_Station · ADS 851</span><span class="ok">Online · 100 ms</span>' },
    vars: [['MAIN.fbStation.nStep', 'INT', 20], ['GVL_IO.rPressure', 'REAL', 6.12], ['MAIN.fbConveyor.rSpeed', 'REAL', 0.84], ['GVL_IO.bDoorClosed', 'BOOL', true], ['MAIN.nPartsTotal', 'DINT', 18342]],
    body: function () {
      return table(['Variable', 'Type', 'Value', 'Min', 'Max', 'Prepared'], this.vars.map(function (v) { return { c: [v[0], v[1], { h: String(v[2]).toUpperCase(), cls: 'num' }, { h: String(v[2]).toUpperCase(), cls: 'num' }, { h: String(v[2]).toUpperCase(), cls: 'num' }, { h: '', cls: 'num' }] }; }), ['36%', '10%', '14%', '13%', '13%', '14%']);
    },
    run: async function (r) {
      var v = S.WatchTable.vars.map(function (x) { return x[2]; }), min = v.slice(), max = v.slice(), tick = 0;
      r.q('.mw-body').innerHTML = S.WatchTable.body();
      while (r.alive) {
        tick++;
        var rows = r.qa('tbody tr');
        v[0] = [10, 20, 30, 40][Math.floor(tick / 12) % 4];
        v[1] = +(6 + Math.sin(tick / 6) * 0.4 + rnd(-0.05, 0.05)).toFixed(2);
        v[2] = +(0.8 + Math.sin(tick / 9) * 0.2).toFixed(2);
        v[3] = (tick % 40) < 34;
        v[4] = 18342 + Math.floor(tick / 10);
        rows.forEach(function (row, i) {
          var cells = row.children, val = v[i];
          if (typeof val === 'number') { min[i] = Math.min(min[i], val); max[i] = Math.max(max[i], val); }
          var txt = String(val).toUpperCase();
          if (cells[2].textContent !== txt) { cells[2].textContent = txt; flash(cells[2]); }
          if (typeof val === 'number') { cells[3].textContent = min[i]; cells[4].textContent = max[i]; }
        });
        if (tick % 60 === 20) { rows[2].children[5].textContent = '1.20'; r.q('[data-id="w"]').classList.add('pending'); }
        if (tick % 60 === 40) { rows[2].children[5].textContent = ''; r.q('[data-id="w"]').classList.remove('pending'); rows[2].classList.add('sel'); }
        if (tick % 60 === 46) rows[2].classList.remove('sel');
        await r.wait(320);
      }
    }
  };
  S.WriteJournal = {
    d: { title: 'Write Journal', icon: 'Icon.History', host: 'Visual Studio', tools: [{ input: 'Search', i: 'Icon.Search' }, { l: 'Errors only' }, '|', { i: 'Icon.History', l: 'History' }, { i: 'Icon.Csv' }], status: '<span id="wj">Session · 3 writes</span>' },
    seed: [['14:02:11', 'WatchTable', 'GVL.rSetSpeed', '0.80', '1.20', 'ok'], ['14:01:47', 'QuickDashboard', 'MAIN.bJogFwd', 'FALSE', 'TRUE', 'ok'], ['13:58:30', 'AI Chat', 'GVL.tClampDelay', 'T#2S', 'T#1S500MS', 'ok']],
    body: function () { return table(['Time', 'Tool', 'Variable', 'Old', 'New', ''], this.seed.map(function (x) { return { c: [{ h: x[0], cls: 'num' }, x[1], x[2], { h: x[3], cls: 'num' }, { h: x[4], cls: 'num' }, { h: ic('Icon.Check') }] }; }), ['15%', '20%', '27%', '14%', '16%', '8%']); },
    run: async function (r) {
      while (r.alive) {
        r.q('.mw-body').innerHTML = S.WriteJournal.body(); r.q('#wj').textContent = 'Session · 3 writes';
        await r.wait(1500);
        var tb = r.q('tbody');
        tb.insertAdjacentHTML('afterbegin', rowHtml({ cls: 'enter', c: [{ h: '14:03:05', cls: 'num' }, 'Declarations', 'FB_Drill.nRpm', { h: '1800', cls: 'num' }, { h: '2400', cls: 'num' }, { h: ic('Icon.Check') }] }));
        r.q('#wj').textContent = 'Session · 4 writes';
        await r.wait(1400);
        var row = r.qa('tbody tr')[0];
        await r.moveTo(row); await r.click(); row.classList.add('sel');
        await r.wait(700);
        tb.insertAdjacentHTML('afterbegin', rowHtml({ cls: 'enter', c: [{ h: '14:03:12', cls: 'num' }, 'Restore', 'FB_Drill.nRpm', { h: '2400', cls: 'num' }, { h: '1800', cls: 'num' }, { h: ic('Icon.Restore') }] }));
        row.classList.remove('sel');
        await toast(r, 'Old value restored');
        await r.wait(1200);
      }
    }
  };
  S.IoResolver = {
    d: { title: 'IO Resolver', icon: 'Icon.Ethernet', host: 'Visual Studio', tools: [{ input: 'EL1008 s05', i: 'Icon.Search' }, { l: 'All', on: true, id: 'all' }, { l: 'Inputs' }, { l: 'Outputs' }], status: '<span><span class="ok">124 linked</span> · <span class="warn">2 not linked</span> · <span class="err" id="dup">1 duplicate</span> · 9 free</span>' },
    rows: [['GVL_IO.I_PartPresent', '%IX12.0', 'Term 5 (EL1008)', 'Ch 1', 'ok'], ['GVL_IO.I_ClampClosed', '%IX12.1', 'Term 5 (EL1008)', 'Ch 2', 'ok'], ['GVL_IO.I_DoorClosed', '%IX12.2', 'Term 5 (EL1008)', 'Ch 3', 'err'], ['GVL_IO.I_AirOk', '%IX12.2', 'Term 5 (EL1008)', 'Ch 3', 'err'], ['GVL_IO.Q_Clamp', '%QX20.0', 'Term 7 (EL2008)', 'Ch 1', 'ok'], ['GVL_IO.Q_Drill', '%QX20.1', '–', '–', 'warn']],
    body: function () {
      return table(['Variable', 'Address', 'Terminal', 'Ch', ''], this.rows.map(function (x) { return { cls: 'k-' + x[4], c: [x[0], { h: x[1], cls: 'num' }, x[2], x[3], { h: x[4] === 'ok' ? '<span style="color:#89d185">' + ic('Icon.Check') + '</span>' : x[4] === 'err' ? pill('Duplicate', 'err') : pill('Not linked', 'warn') }] }; }), ['34%', '15%', '27%', '9%', '15%']);
    },
    run: async function (r) {
      while (r.alive) {
        r.q('.mw-body').innerHTML = S.IoResolver.body();
        var rows = r.qa('tbody tr');
        rows.forEach(function (x) { x.style.display = ''; });
        await r.wait(2200);
        flash(r.q('#dup'));
        await r.moveTo(rows[2]); await r.click();
        rows.forEach(function (x) { if (!x.classList.contains('k-err')) x.style.display = 'none'; else x.classList.add('sel'); });
        await r.wait(2600);
        rows.forEach(function (x) { x.style.display = ''; x.classList.remove('sel'); });
        await r.wait(1200);
      }
    }
  };
  S.DeclarationEditor = {
    d: { title: 'Declarations – FB_Station', icon: 'Icon.List', host: 'Visual Studio', tools: [{ i: 'Icon.Plus', l: 'Variable' }, { i: 'Icon.Trash' }, '|', { input: 'Filter', i: 'Icon.Filter' }, { i: 'Icon.Save' }], status: '<span>12 variables</span><span id="de"></span>' },
    body: function () {
      var rows = [['VAR_INPUT', 'bStart', 'BOOL', '', 'Start request'], ['VAR_INPUT', 'tDelay', 'TIME', 'T#2S', 'Clamp delay'], ['VAR_OUTPUT', 'bDone', 'BOOL', '', 'Cycle done'], ['VAR', 'nStep', 'INT', '10', 'Step of the sequence'], ['VAR', 'fbTimer', 'TON', '', '']];
      return table(['Section', 'Name', 'Type', 'Initial', 'Comment'], rows.map(function (x) { return { c: [{ h: '<span style="color:#9a9aa0">' + x[0] + '</span>' }, { h: '<span class="v">' + x[1] + '</span>' }, { h: '<span class="t">' + x[2] + '</span>' }, { h: x[3], cls: 'num' }, x[4]] }; }), ['18%', '20%', '14%', '16%', '32%']);
    },
    run: async function (r) {
      while (r.alive) {
        r.q('.mw-body').innerHTML = S.DeclarationEditor.body(); r.q('#de').textContent = '';
        await r.wait(1200);
        var cell = r.qa('tbody tr')[1].children[3];
        await r.moveTo(cell); await r.click(); await r.click();
        cell.style.outline = '1px solid #5b728f';
        await r.type(cell, 'T#1S500MS', 90);
        cell.style.outline = '';
        flash(cell);
        r.q('#de').innerHTML = '<span class="ok">Saved to FB_Station.TcPOU</span>';
        await r.wait(1200);
        r.q('tbody').insertAdjacentHTML('beforeend', rowHtml({ cls: 'enter', c: [{ h: '<span style="color:#9a9aa0">VAR</span>' }, { h: '<span class="v">rPressure</span>' }, { h: '<span class="t">REAL</span>' }, { h: '6.0', cls: 'num' }, 'Air pressure in bar'] }));
        await r.wait(2600);
      }
    }
  };
  S.CrossReference = {
    d: { title: 'Cross references', icon: 'Icon.Link', host: 'Companion', tools: [{ input: '', i: 'Icon.Search', focus: true }, { l: 'Writes' }, { l: 'Reads' }], status: '<span id="xr">Type a variable</span>' },
    body: function () { return table(['POU', 'Line', 'Access', 'Code'], [], ['24%', '10%', '14%', '52%']); },
    run: async function (r) {
      var hits = [['FB_Station', '12', 'Declared', 'acc', 'bClamp : BOOL;'], ['FB_Station', '34', 'Write', 'warn', 'bClamp := TRUE;'], ['FB_Station', '51', 'Write', 'warn', 'bClamp := FALSE;'], ['FB_Station', '58', 'Read', 'ok', 'Q_Clamp := bClamp;'], ['MAIN', '20', 'Read', 'ok', 'IF fbStation.bClamp THEN']];
      while (r.alive) {
        r.q('.mw-body').innerHTML = S.CrossReference.body(); r.q('#xr').textContent = 'Type a variable';
        await r.wait(800);
        await r.type(r.q('.mw-tools .txt'), 'bClamp', 110);
        var tb = r.q('tbody');
        for (var i = 0; i < hits.length && r.alive; i++) { var h = hits[i]; tb.insertAdjacentHTML('beforeend', rowHtml({ cls: 'enter', c: [h[0], { h: h[1], cls: 'num' }, { h: pill(h[2], h[3]) }, { h: hl(h[4]), cls: 'num' }] })); await r.wait(200); }
        r.q('#xr').innerHTML = '<span class="ok">5 places · 2 POUs</span> · without XAE';
        await r.wait(3400);
      }
    }
  };
  S.QuickSearch = {
    d: { title: 'QuickSearch', icon: 'Icon.Search', host: 'Visual Studio', tools: [{ input: '', i: 'Icon.Search', focus: true }, { l: 'Aa' }, { l: '.*' }], status: '<span id="qs">PLC_Station · 214 files indexed</span>' },
    body: function () { return '<div class="m-list"></div>'; },
    run: async function (r) {
      var res = [['FB_Station', '34', '    bClamp := TRUE;'], ['FB_Station', '51', '    bClamp := FALSE;'], ['FB_Gripper', '18', '    IF bClampOk AND bArmDown THEN'], ['MAIN', '20', 'IF fbStation.bClamp THEN'], ['GVL_IO', '7', '    Q_Clamp AT %QX20.0 : BOOL;']];
      while (r.alive) {
        r.q('.mw-body').innerHTML = S.QuickSearch.body(); r.q('#qs').textContent = 'PLC_Station · 214 files indexed';
        var input = r.q('.mw-tools .txt'), list = r.q('.m-list');
        input.textContent = '';
        await r.wait(700);
        var q = 'clamp';
        for (var i = 1; i <= q.length && r.alive; i++) {
          input.textContent = q.slice(0, i);
          list.innerHTML = res.slice(0, Math.min(res.length, i + 1)).map(function (x) {
            var line = esc(x[2]).replace(/(clamp)/i, '<mark style="background:#614d00;color:#fff;border-radius:2px">$1</mark>');
            return '<div class="m-row enter">' + ic('Icon.File') + '<span style="width:86px;color:#9cdcfe">' + x[0] + '</span><span style="width:30px;color:#6a6a70;font-family:var(--mono)">' + x[1] + '</span><span style="font-family:var(--mono)">' + line + '</span></div>';
          }).join('');
          await r.wait(180);
        }
        r.q('#qs').innerHTML = '<span class="ok">5 hits in 4 POUs · 12 ms</span>';
        var rows = r.qa('.m-row');
        await r.moveTo(rows[1]); await r.click(); rows[1].classList.add('sel');
        await r.wait(2600);
      }
    }
  };
  S.QuickSnapshot = {
    d: { title: 'QuickSnapshot – Compare', icon: 'Icon.Copy', host: 'Companion', tools: [{ i: 'Icon.Online', l: 'Online', on: true }, { i: 'Icon.Save', l: 'Snapshot' }, { i: 'Icon.Exchange', l: 'Compare', on: true }, '|', { i: 'Icon.Bolt', l: 'Restore', cls: 'write', id: 'w' }], status: '<span id="qn">Snapshot 2026-12-10 08:14 · 1 248 values</span>' },
    rows: [['Recipe.rFeedRate', '1.250', '1.250'], ['Recipe.nDrillRpm', '2400', '2600'], ['Axis1.rHomeOffset', '12.40', '12.40'], ['Counters.nPartsTotal', '18342', '18511'], ['Recipe.tClampDelay', 'T#2S', 'T#1S500MS']],
    body: function () { return table(['Variable', 'Snapshot', 'PLC now', ''], this.rows.map(function (x) { var diff = x[1] !== x[2]; return { cls: diff ? 'df' : '', c: [x[0], { h: x[1], cls: 'num' }, { h: x[2], cls: 'num' }, { h: diff ? pill('Changed', 'warn') : pill('Equal', 'mute') }] }; }), ['38%', '20%', '22%', '20%']); },
    run: async function (r) {
      while (r.alive) {
        r.q('.mw-body').innerHTML = S.QuickSnapshot.body();
        r.q('[data-id="w"]').classList.remove('pending');
        await r.wait(1400);
        var diffs = r.qa('tbody tr.df');
        for (var i = 0; i < diffs.length; i++) { diffs[i].classList.add('sel'); await r.wait(450); }
        r.q('[data-id="w"]').classList.add('pending');
        r.q('#qn').innerHTML = '<span class="warn">3 differences · selected for restore</span>';
        await r.wait(2600);
        diffs.forEach(function (d) { d.classList.remove('sel'); });
        r.q('#qn').textContent = 'Snapshot 2026-12-10 08:14 · 1 248 values';
        await r.wait(800);
      }
    }
  };
  S.TargetInspector = {
    d: { title: 'Target Inspector', icon: 'Icon.Monitor', host: 'Companion', tools: [{ input: '192.168.10.20.1.1', i: 'Icon.NetworkGlobe' }, { i: 'Icon.Refresh', l: 'Read', id: 'go' }], status: '<span id="ti">Not read yet</span>' },
    kv: [['Target', 'CX5140 · Line3-Station'], ['TwinCAT', '3.1.4026.12'], ['State', pill('Run', 'ok')], ['Boot project', pill('Matches running project', 'ok')], ['PLC runtimes', '2 (Port 851, 852)'], ['Libraries', '18 · 2 newer in repository'], ['Uptime', '41 d 06 h']],
    body: function () { return '<div class="m-kv"></div>'; },
    run: async function (r) {
      while (r.alive) {
        r.q('.mw-body').innerHTML = S.TargetInspector.body(); r.q('#ti').textContent = 'Not read yet';
        await r.wait(900);
        r.q('[data-id="go"]').classList.add('on');
        await r.wait(600);
        var box = r.q('.m-kv');
        for (var i = 0; i < S.TargetInspector.kv.length && r.alive; i++) { box.insertAdjacentHTML('beforeend', '<div class="enter">' + S.TargetInspector.kv[i][0] + '</div><div class="enter">' + S.TargetInspector.kv[i][1] + '</div>'); await r.wait(220); }
        r.q('[data-id="go"]').classList.remove('on');
        r.q('#ti').innerHTML = '<span class="ok">Read in 0.4 s – without the engineering project</span>';
        await r.wait(3600);
      }
    }
  };

  // Pruefschritte (Route Doctor, Machine Backup, Abnahmeprotokoll)
  function checksHtml(items) { return '<div style="padding:8px 0">' + items.map(function (t) { return '<div class="m-check"><span class="st"></span><span>' + t[0] + '</span><span class="r" style="color:#9a9aa0;font-size:11px"></span></div>'; }).join('') + '</div>'; }
  S.RouteDoctor = {
    d: { title: 'ADS Route Doctor', icon: 'Icon.World', host: 'Companion', tools: [{ input: 'CX-Line3 (192.168.10.20)', i: 'Icon.NetworkGlobe' }, { i: 'Icon.Play', l: 'Diagnose', id: 'go' }], status: '<span id="rd">Ready</span>' },
    items: [['Target answers ping', 'ok', '2 ms'], ['ADS port 48898 reachable', 'ok', 'open'], ['AMS Net ID of the target', 'ok', '192.168.10.20.1.1'], ['Route on the target for this PC', 'bad', 'missing'], ['Local route to the target', 'ok', 'found']],
    body: function () { return checksHtml(this.items) + '<div class="m-fix">' + ic('Icon.Bulb') + ' <b>Fix:</b> On the target, the route for <b>ENG-PC-07</b> is missing. Use <i>Add Route</i> with “Remote route: IP address” – PLC# shows you the exact values.</div>'; },
    run: async function (r) {
      while (r.alive) {
        r.q('.mw-body').innerHTML = S.RouteDoctor.body(); r.q('#rd').textContent = 'Ready';
        await r.wait(900);
        r.q('[data-id="go"]').classList.add('on');
        var rows = r.qa('.m-check');
        for (var i = 0; i < rows.length && r.alive; i++) {
          var st = rows[i].querySelector('.st'); st.className = 'st run';
          await r.wait(520);
          st.className = 'st ' + S.RouteDoctor.items[i][1];
          rows[i].querySelector('.r').textContent = S.RouteDoctor.items[i][2];
        }
        r.q('[data-id="go"]').classList.remove('on');
        r.q('#rd').innerHTML = '<span class="err">1 problem found</span>';
        r.q('.m-fix').classList.add('show');
        await r.wait(4200);
      }
    }
  };
  S.MachineBackup = {
    d: { title: 'Machine Backup', icon: 'Icon.Reset', host: 'Companion', tools: [{ input: 'CX-Line3', i: 'Icon.NetworkGlobe' }, { i: 'Icon.Download', l: 'Back up', id: 'go' }, { i: 'Icon.Upload', l: 'Restore' }], status: '<span id="mb">Last backup: 3 days ago</span>' },
    files: ['Boot\\CurrentConfig.xml', 'Boot\\Plc\\Port_851.app', 'Boot\\Plc\\Port_851.crc', 'Boot\\TC\\TcRegistry.xml', 'Boot\\Plc\\Port_851_boot.tizip'],
    body: function () { return '<div class="m-progress"><i></i></div>' + checksHtml(this.files.map(function (f) { return ['<span style="font-family:var(--mono)">' + f + '</span>']; })); },
    run: async function (r) {
      while (r.alive) {
        r.q('.mw-body').innerHTML = S.MachineBackup.body(); r.q('#mb').textContent = 'Last backup: 3 days ago';
        await r.wait(900);
        r.q('[data-id="go"]').classList.add('on');
        var rows = r.qa('.m-check'), bar = r.q('.m-progress i');
        for (var i = 0; i < rows.length && r.alive; i++) {
          rows[i].querySelector('.st').className = 'st run';
          await r.wait(420);
          rows[i].querySelector('.st').className = 'st ok';
          rows[i].querySelector('.r').textContent = 'SHA-256 ' + Math.random().toString(16).slice(2, 10);
          bar.style.width = ((i + 1) / rows.length * 100) + '%';
        }
        r.q('[data-id="go"]').classList.remove('on');
        r.q('#mb').innerHTML = '<span class="ok">Backup complete · 128 files · checksums verified</span>';
        await toast(r, 'Saved to Backups\\CX-Line3\\2026-12-16');
        await r.wait(1500);
      }
    }
  };
  S.CommissioningReport = {
    d: { title: 'Acceptance Reports – SAT Line 3', icon: 'Icon.ListCheck', host: 'Companion', tools: [{ l: 'Machine data' }, { l: 'Checklist', on: true }, { l: 'Notes' }, '|', { i: 'Icon.Pdf', l: 'PDF report', id: 'pdf' }], status: '<span id="cr">0 / 6 checked</span>' },
    items: ['Emergency stop circuit tested', 'Safety doors and interlocks', 'Axis homing and limits', 'IO check against IO list', 'Recipe parameters verified', 'Backup of the controller saved'],
    body: function () { return checksHtml(this.items.map(function (t) { return [t]; })) + '<div class="m-fix" style="background:rgba(255,255,255,.04);border-color:#3f3f46;color:#cfcfcf">' + ic('Icon.Note') + ' 14:20 – Proximity switch B12 replaced, customer informed.</div>'; },
    run: async function (r) {
      while (r.alive) {
        r.q('.mw-body').innerHTML = S.CommissioningReport.body(); r.q('#cr').textContent = '0 / 6 checked';
        var rows = r.qa('.m-check');
        await r.wait(700);
        for (var i = 0; i < rows.length && r.alive; i++) { rows[i].querySelector('.st').className = 'st ok'; rows[i].querySelector('.r').textContent = 'T. D. · 14:' + (10 + i * 2); r.q('#cr').textContent = (i + 1) + ' / 6 checked'; await r.wait(380); }
        r.q('.m-fix').classList.add('show');
        await r.wait(1000);
        r.q('[data-id="pdf"]').classList.add('on');
        await toast(r, 'SAT_Line3_2026-12-16.pdf created');
        r.q('[data-id="pdf"]').classList.remove('on');
        await r.wait(1400);
      }
    }
  };

  // Diagramme
  function wave(fn, n, w, h, pad) {
    var pts = [];
    for (var i = 0; i <= n; i++) { var x = i / n; pts.push((pad + x * (w - 2 * pad)).toFixed(1) + ',' + (h / 2 - fn(x) * (h / 2 - pad)).toFixed(1)); }
    return 'M' + pts.join(' L');
  }
  function grid(w, h) {
    var s = '';
    for (var i = 1; i < 10; i++) s += '<line x1="' + (w * i / 10) + '" y1="0" x2="' + (w * i / 10) + '" y2="' + h + '" stroke="#2b2b2e"/>';
    for (var j = 1; j < 6; j++) s += '<line x1="0" y1="' + (h * j / 6) + '" x2="' + w + '" y2="' + (h * j / 6) + '" stroke="#2b2b2e"/>';
    return s;
  }
  S.QuickScope = {
    d: { title: 'QuickScope – Clamp cycle', icon: 'Icon.Activity', host: 'Companion', tall: true, tools: [{ i: 'Icon.Online', l: 'Online', on: true }, { i: 'Icon.Record', l: 'Record', id: 'rec' }, { l: 'Trigger: bClamp ↑' }, '|', { i: 'Icon.CursorLine' }, { i: 'Icon.ZoomIn' }, { i: 'Icon.Fit' }], status: '<span>ADS 851 · 1 ms</span><span id="qsc">Waiting for trigger</span>' },
    body: function () { return '<div class="m-legend"><span><i style="background:#5aa2f0"></i>rPressure</span><span><i style="background:#89d185"></i>bClamp</span><span><i style="background:#e0b341"></i>rDrillCurrent</span></div><div class="m-chart"><svg viewBox="0 0 600 330" preserveAspectRatio="none"></svg></div>'; },
    run: async function (r) {
      var W = 600, H = 330;
      while (r.alive) {
        var svg = r.q('.m-chart svg');
        r.q('#qsc').textContent = 'Waiting for trigger';
        svg.innerHTML = grid(W, H);
        await r.wait(700);
        r.q('[data-id="rec"]').classList.add('on');
        var p1 = wave(function (x) { return x < 0.25 ? -0.55 : -0.55 + 1.2 * (1 - Math.exp(-(x - 0.25) * 9)) + Math.sin(x * 60) * 0.03; }, 160, W, H, 22);
        var p2 = 'M22,250 L170,250 L170,190 L470,190 L470,250 L578,250';
        var p3 = wave(function (x) { return x < 0.42 || x > 0.78 ? -0.85 : -0.85 + 0.9 * Math.sin((x - 0.42) / 0.36 * Math.PI) + rnd(-0.04, 0.04); }, 140, W, H, 22);
        svg.insertAdjacentHTML('beforeend', '<line x1="170" y1="0" x2="170" y2="' + H + '" stroke="#f48771" stroke-dasharray="4 4"/>' +
          [[p1, '#5aa2f0'], [p2, '#89d185'], [p3, '#e0b341']].map(function (p) { return '<path d="' + p[0] + '" fill="none" stroke="' + p[1] + '" stroke-width="2" pathLength="1" stroke-dasharray="1" stroke-dashoffset="1" style="transition:stroke-dashoffset 2.2s linear"/>'; }).join(''));
        await r.wait(60);
        r.qa('.m-chart path').forEach(function (p) { p.style.strokeDashoffset = '0'; });
        r.q('#qsc').innerHTML = '<span class="ok">Triggered · recording 2.0 s</span>';
        await r.wait(2400);
        r.q('[data-id="rec"]').classList.remove('on');
        svg.insertAdjacentHTML('beforeend', '<g id="cur"><line x1="250" y1="0" x2="250" y2="' + H + '" stroke="#fff" stroke-opacity=".7"/><line x1="250" y1="0" x2="250" y2="' + H + '" stroke="#fff" stroke-opacity=".7" id="c2"/><rect x="258" y="8" width="128" height="22" rx="4" fill="#2d2d30" stroke="#4a4a50"/><text x="266" y="23" fill="#e6e6e6" font-size="12" font-family="Consolas,monospace" id="dt">Δt 0 ms</text></g>');
        await r.wait(400);
        var c2 = r.q('#c2');
        for (var i = 0; i <= 16 && r.alive; i++) {
          var p = 1 - Math.pow(1 - i / 16, 3), x = 250 + 220 * p;
          c2.setAttribute('x1', x); c2.setAttribute('x2', x);
          r.q('#dt').textContent = 'Δt ' + Math.round(p * 734) + ' ms';
          await r.wait(60);
        }
        r.q('#qsc').innerHTML = '<span class="ok">Clamp time 734 ms · max 6.4 bar</span>';
        await r.wait(3200);
      }
    }
  };
  S.MiniScope = {
    d: { title: 'MiniScope', icon: 'Icon.Activity', host: 'Visual Studio', tools: [{ i: 'Icon.Pin', on: true }, { i: 'Icon.Pause' }, '|', { l: '10 s' }], status: '<span>3 signals · always on top</span><span class="ok">Live</span>' },
    body: function () { return '<div class="m-legend"><span><i style="background:#5aa2f0"></i>rSpeed</span><span><i style="background:#89d185"></i>bMotorOn</span><span><i style="background:#e0b341"></i>rTorque</span></div><div class="m-chart"><svg viewBox="0 0 600 320" preserveAspectRatio="none"></svg></div>'; },
    run: async function (r) {
      var W = 600, H = 320, t = 0, svg = r.q('.m-chart svg');
      svg.innerHTML = grid(W, H) + '<path id="a" fill="none" stroke="#5aa2f0" stroke-width="2"/><path id="b" fill="none" stroke="#89d185" stroke-width="2"/><path id="c" fill="none" stroke="#e0b341" stroke-width="1.6"/>';
      var a = r.q('#a'), b = r.q('#b'), c = r.q('#c');
      while (r.alive) {
        t += 0.03;
        a.setAttribute('d', wave(function (x) { return 0.55 * Math.sin((x + t) * 9) * Math.cos((x + t) * 2); }, 120, W, H, 16));
        b.setAttribute('d', wave(function (x) { return Math.sin((x + t) * 4) > 0 ? 0.75 : 0.35; }, 120, W, H, 16));
        c.setAttribute('d', wave(function (x) { return -0.45 + 0.25 * Math.sin((x + t) * 15) + 0.05 * Math.sin((x + t) * 70); }, 160, W, H, 16));
        await r.wait(60);
      }
    }
  };
  S.PerformanceAnalysis = {
    d: { title: 'Performance Analysis', icon: 'Icon.ChartFunnel', host: 'Visual Studio', tall: true, tools: [{ i: 'Icon.Online', l: 'Online', on: true }, { i: 'Icon.Record', l: 'Measure', on: true }, '|', { l: '6 step chains' }], status: '<span>Line 3 · 42 cycles measured</span><span class="warn">Bottleneck: Drill station</span>' },
    bars: [['Infeed', 2.1], ['Clamp', 3.0], ['Drill station', 4.8, 1], ['Deburr', 3.6], ['Inspect', 2.4], ['Outfeed', 1.7]],
    body: function () {
      return '<div class="m-kpis"><div class="m-kpi"><small>Cycle time</small><b id="k1">0.00 s</b></div><div class="m-kpi"><small>Cycles / min</small><b id="k2">0.0</b></div><div class="m-kpi"><small>Wait share</small><b id="k3">0 %</b></div></div><div class="m-bars">' +
        this.bars.map(function (b) { return '<div class="m-bar' + (b[2] ? ' hot' : '') + '"><span>' + b[0] + '</span><div class="track"><div class="fill" data-w="' + (b[1] / 5 * 100) + '"></div></div><span class="val">' + b[1].toFixed(2) + ' s</span></div>'; }).join('') + '</div>';
    },
    run: async function (r) {
      while (r.alive) {
        r.q('.mw-body').innerHTML = S.PerformanceAnalysis.body();
        await r.wait(500);
        var fills = r.qa('.fill');
        for (var i = 0; i < fills.length; i++) { fills[i].style.width = fills[i].getAttribute('data-w') + '%'; await r.wait(140); }
        for (var k = 0; k <= 20 && r.alive; k++) { var p = k / 20; r.q('#k1').textContent = (4.82 * p).toFixed(2) + ' s'; r.q('#k2').textContent = (12.4 * p).toFixed(1); r.q('#k3').textContent = Math.round(18 * p) + ' %'; await r.wait(45); }
        await r.wait(4200);
      }
    }
  };

  S.AiChat = {
    d: { title: 'AI Chat', icon: 'Icon.Message', host: 'Visual Studio', tall: true, tools: [{ i: 'Icon.Sidebar' }, { l: 'Diagnosis station 3' }, '|', { i: 'Icon.Plus' }, { i: 'Icon.Settings' }] },
    body: function () { return '<div class="m-chat"></div>'; },
    run: async function (r) {
      var script = [
        ['me', 'Why does station 3 lose time in the clamp step?'],
        ['call', 'plcsharp_data_read – step times FB_Station'], ['call', 'plc_find_symbols – “clamp”'], ['call', 'plc_record – 3 signals, 10 s'],
        ['ai', 'Step 20 <b>Clamp part</b> takes 1.18 s instead of 0.45 s. The pressure <b>rPressure</b> only reaches 6 bar after 0.9 s – the clamp waits for <b>bClamped</b>. Check the throttle valve or lower <b>tClampDelay</b>.'],
        ['ai', 'Shall I add <b>rPressure</b> and <b>bClamped</b> to a QuickDashboard for the test?']];
      while (r.alive) {
        var box = r.q('.m-chat'); box.innerHTML = '';
        for (var i = 0; i < script.length && r.alive; i++) {
          var s = script[i];
          if (s[0] === 'call') {
            box.insertAdjacentHTML('beforeend', '<div class="m-call"><span class="spin"></span><span>' + esc(s[1]) + '</span></div>');
            var call = box.lastElementChild;
            await r.wait(700);
            call.querySelector('.spin').outerHTML = ic('Icon.Check');
          } else {
            box.insertAdjacentHTML('beforeend', '<div class="m-msg ' + s[0] + '">' + (s[0] === 'me' ? esc(s[1]) : '') + '</div>');
            if (s[0] === 'ai') {
              var msg = box.lastElementChild, parts = s[1].split(' ');
              for (var w = 1; w <= parts.length && r.alive; w += 2) { msg.innerHTML = parts.slice(0, w).join(' '); await r.wait(55); }
              msg.innerHTML = s[1];
            }
            await r.wait(s[0] === 'me' ? 900 : 1300);
          }
        }
        await r.wait(3800);
      }
    }
  };

  // Topologie (EtherCAT, PROFINET)
  S.EtherCatDiagnostics = {
    d: { title: 'EtherCAT Diagnostics', icon: 'Icon.Ethernet', host: 'Visual Studio', tools: [{ i: 'Icon.Online', l: 'Online', on: true }, { i: 'Icon.Refresh' }, '|', { l: 'CRC errors' }], status: '<span id="ec">Device 2 (EtherCAT) · 6 slaves</span>' },
    nodes: [['Master', 'CX5140'], ['Term 1', 'EK1100'], ['Term 5', 'EL1008'], ['Term 7', 'EL2008'], ['Term 9', 'EL7041'], ['Term 11', 'EK1110']],
    body: function () {
      return '<div class="m-topo">' + this.nodes.map(function (n, i) { return (i ? '<div class="m-link"></div>' : '') + '<div class="m-node"><b>' + n[1] + '</b>' + n[0] + '<br><span class="st">' + pill(i ? 'OP' : 'Run', 'ok') + '</span></div>'; }).join('') + '</div>';
    },
    run: async function (r) {
      while (r.alive) {
        r.q('.mw-body').innerHTML = S.EtherCatDiagnostics.body(); r.q('#ec').textContent = 'Device 2 (EtherCAT) · 6 slaves · all OP';
        await r.wait(2200);
        var link = r.qa('.m-link')[3], node = r.qa('.m-node')[4];
        link.classList.add('err'); link.innerHTML = '<span class="crc">CRC 0</span>';
        node.classList.add('err'); node.querySelector('.st').innerHTML = pill('SAFEOP', 'warn');
        for (var i = 1; i <= 14 && r.alive; i++) { link.querySelector('.crc').textContent = 'CRC ' + i; await r.wait(170); }
        r.q('#ec').innerHTML = '<span class="err">Term 9 port A: 14 CRC errors – check the cable between Term 7 and Term 9</span>';
        await r.wait(3800);
      }
    }
  };
  S.TiaHardware = {
    d: { title: 'TIA Hardware – PROFINET scan', icon: 'Icon.Monitor', host: 'Companion', tools: [{ l: 'Table' }, { l: 'Topology', on: true }, { i: 'Icon.ZoomScan', l: 'Scan', id: 'scan' }, '|', { i: 'Icon.Plus', l: 'Add to TIA' }], status: '<span id="th">Line3_Infeed · PN/IE_1</span>' },
    devs: [['CPU 1516', 'plc-line3', 'ok', 'In project'], ['IM155-6', 'et200sp-1', 'ok', 'In project'], ['G120 CU250', 'drive-feed', 'ok', 'In project'], ['IM155-6', 'et200sp-2', 'warn', 'Not in project'], ['KTP700', 'hmi-line3', 'ok', 'In project']],
    body: function () { return '<div class="m-topo"></div>'; },
    run: async function (r) {
      while (r.alive) {
        r.q('.mw-body').innerHTML = S.TiaHardware.body(); r.q('#th').textContent = 'Line3_Infeed · PN/IE_1';
        await r.wait(700);
        r.q('[data-id="scan"]').classList.add('on');
        var topo = r.q('.m-topo');
        for (var i = 0; i < S.TiaHardware.devs.length && r.alive; i++) {
          var d = S.TiaHardware.devs[i];
          topo.insertAdjacentHTML('beforeend', (i ? '<div class="m-link"></div>' : '') + '<div class="m-node scan' + (d[2] === 'warn' ? ' err' : '') + '" style="width:86px"><b>' + d[0] + '</b>' + d[1] + '<br><span class="st">' + pill(d[3], d[2] === 'warn' ? 'warn' : 'ok') + '</span></div>');
          await r.wait(480);
        }
        r.q('[data-id="scan"]').classList.remove('on');
        r.q('#th').innerHTML = '<span class="ok">5 devices found</span> · <span class="warn">1 not in the project</span>';
        await r.wait(3600);
      }
    }
  };

  S.QuickDashboard = {
    d: { title: 'QuickDashboard – Station 3', icon: 'Icon.Dashboard', host: 'Companion', tools: [{ i: 'Icon.Online', l: 'Online', on: true }, { i: 'Icon.Edit', l: 'Design' }, '|', { i: 'Icon.Gauge' }, { i: 'Icon.ToggleOn' }, { i: 'Icon.Sliders' }], status: '<span>PLC_Station · ADS 851</span><span class="ok">Online</span>' },
    body: function () {
      return '<div class="m-dash">' +
        '<div class="m-w" style="left:4%;top:7%"><small>Speed</small><svg class="m-gauge" viewBox="0 0 100 56"><path d="M8,52 A42,42 0 0 1 92,52" fill="none" stroke="#3a3a3f" stroke-width="8" stroke-linecap="round"/><path id="g" d="M8,52 A42,42 0 0 1 92,52" fill="none" stroke="#5b728f" stroke-width="8" stroke-linecap="round" pathLength="100" stroke-dasharray="100" stroke-dashoffset="60" style="transition:stroke-dashoffset .5s"/></svg><b id="gv">0.84</b> <small style="display:inline">m/s</small></div>' +
        '<div class="m-w" style="left:38%;top:7%"><small>State</small><div style="margin-top:6px"><span class="m-lamp on" id="l1"></span>Motor on</div><div style="margin-top:6px"><span class="m-lamp" id="l2"></span>Fault</div></div>' +
        '<div class="m-w" style="left:68%;top:7%"><small>Jog forward</small><div style="margin-top:8px"><span class="m-btn" id="jb">Jog</span></div></div>' +
        '<div class="m-w" id="sl" style="left:4%;top:56%"><small>Setpoint</small><div class="m-slider"><i id="sk" style="left:40%"></i></div><b id="sv">0.80</b></div>' +
        '<div class="m-w" id="cnt" style="left:46%;top:56%"><small>Parts</small><b id="pc">18 342</b></div></div>';
    },
    run: async function (r) {
      var tick = 0;
      while (r.alive) {
        r.q('.mw-body').innerHTML = S.QuickDashboard.body();
        for (tick = 0; tick < 40 && r.alive; tick++) {
          var v = 0.8 + Math.sin(tick / 4) * 0.15;
          r.q('#gv').textContent = v.toFixed(2); r.q('#g').style.strokeDashoffset = String(100 - v * 55);
          r.q('#pc').textContent = '18 ' + (342 + Math.floor(tick / 3));
          if (tick === 10) { await r.moveTo(r.q('#jb')); r.q('#jb').classList.add('press'); await r.click(); }
          if (tick === 13) r.q('#jb').classList.remove('press');
          if (tick === 20) { r.q('#sk').style.left = '70%'; r.q('#sv').textContent = '1.20'; }
          if (tick === 28) { var w = r.q('#cnt'); w.classList.add('sel'); await r.moveTo(w); w.style.left = '70%'; w.style.top = '58%'; await r.wait(900); w.classList.remove('sel'); }
          await r.wait(220);
        }
      }
    }
  };

  // ---------- Arbeitsweisen (Nutzer 2026-12-17): VS und XAE als Erweiterung, TIA Portal sprachuebergreifend, Companion echt ----------
  // Menue Erweiterungen > PLC# wie in Visual Studio und der TwinCAT XAE Shell (Gruppen, Tastenkuerzel)
  var DE = LANG === 'de', KEY = DE ? 'Strg+Umschalt+Alt+' : 'Ctrl+Shift+Alt+';
  var PLCM = [['h', DE ? 'Allgemein' : 'General'], ['Icon.Sort', 'Case-Of Refresh', KEY + 'R'], ['Icon.AlignLeft', DE ? 'ST/SCL-Formatter' : 'ST/SCL Formatter', KEY + 'F'],
    ['Icon.ListCheck', DE ? 'StepChain-Diagnose' : 'StepChain Diagnostics', '', 'sc'], ['Icon.Code', 'CodeSnippets'], ['Icon.Code', 'Insert Snippet by Key', KEY + '#'],
    ['Icon.Code', 'Save Selection as Snippet', KEY + 'C'], ['Icon.List', DE ? 'Deklarationen' : 'Declarations'], ['Icon.Activity', 'QuickScope'],
    ['Icon.Edit', DE ? 'Im PLC#-Editor öffnen' : 'Open in PLC# Editor'], ['Icon.Activity', 'MiniScope', KEY + 'M'], ['Icon.Eye', 'WatchTable', '', 'wt'], ['Icon.FileText', 'QuickSnapshot'],
    ['-'], ['h', 'Siemens TIA Portal'], ['Icon.Cpu', 'TIA Portal Explorer', '', 'tia'], ['-'], ['Icon.Help', DE ? 'Tool-Anleitungen' : 'Tool guides'], ['Icon.Info', 'Info'], ['Icon.Message', 'Feedback']];
  function menuRows(rows) {
    return rows.map(function (x) {
      if (x[0] === '-') return '<div class="sep"></div>';
      if (x[0] === 'h') return '<div class="hd">' + esc(x[1]) + '</div>';
      return '<div class="m-row"' + (x[3] ? ' data-k="' + x[3] + '"' : '') + '>' + ic(x[0]) + '<span>' + esc(x[1]) + '</span>' + (x[2] ? '<span class="r">' + esc(x[2]) + '</span>' : '') + (x[4] ? '<span class="r">›</span>' : '') + '</div>';
    }).join('');
  }
  // Echtes Bild aus tools/ProductShots (assets/shots.js) fuer Szenen: Ordner, Bild 1-basiert
  function shot(id, k) { var s = window.PlcShots && window.PlcShots[id], f = s && (s[LANG] || s.en); return f && f[k - 1] ? BASE + f[k - 1] : ''; }
  // TwinCAT-Projekt im Projektmappen-Explorer (Visual Studio und XAE Shell)
  var TC_TREE = [['Icon.Folder', DE ? "Projektmappe 'Line3'" : "Solution 'Line3'", 0], ['Icon.Cpu', 'Line3', 1], ['Icon.Folder', 'SYSTEM', 2], ['Icon.Folder', 'MOTION', 2], ['Icon.Folder', 'PLC', 2],
    ['Icon.Folder', 'Line3_PLC', 3], ['Icon.Folder', 'POUs', 4], ['Icon.File', 'FB_Station', 5], ['Icon.File', 'MAIN', 5], ['Icon.Folder', 'GVLs', 4], ['Icon.Folder', 'SAFETY', 2], ['Icon.Folder', 'I/O', 2]];
  // Visual Studio bzw. XAE: Erweiterungen > PLC# > Tool, das Tool-Fenster (echtes Bild) dockt rechts an
  function idePlugin(o) {
    return {
      d: o.d, dur: 15000, tall: true,
      body: function () {
        var menu = o.menu.map(function (m, i) { return '<span' + (i === o.ext ? ' id="ext"' : '') + '>' + esc(m) + '</span>'; }).join('');
        return '<div class="ide"><div class="ide-menu">' + menu + '</div><div class="ide-main"><div class="ide-tree"><div class="m-list">' +
          TC_TREE.map(function (x, i) { return '<div class="m-row' + (x[1] === 'FB_Station' ? ' sel' : '') + '" style="padding-left:' + (6 + x[2] * 11) + 'px">' + ic(x[0]) + '<span>' + esc(x[1]) + '</span></div>'; }).join('') + '</div></div><div class="ide-ed">' +
          codeHtml(['CASE nStep OF', '    0:  IF bStart THEN nStep := 10; END_IF', '    10: bClamp := TRUE;', '        IF bClamped THEN nStep := 20; END_IF', '    20: bDrill := TRUE;', '        IF tDrill.Q THEN nStep := 30; END_IF', '    30: bClamp := FALSE;', '        nStep := 0;', 'END_CASE']) + '</div></div>' +
          '<div class="ide-dock right" id="dock"><div class="ide-tab">' + ic(o.toolIcon) + esc(o.toolName) + '</div><img src="' + shot(o.shot, o.frame) + '" alt=""></div>' +
          '<div class="m-menu ext" id="dd">' + menuRows([['Icon.Settings', DE ? 'Erweiterungen verwalten' : 'Manage Extensions'], ['-'], ['Icon.Code', 'PLC#', '', 'plc', true]]) + '</div>' +
          '<div class="m-menu sub" id="sub">' + menuRows(PLCM) + '</div>' + (o.badge ? '<div class="ide-badge">' + o.badge + '</div>' : '') + '</div>';
      },
      run: async function (r) {
        var self = this;
        while (r.alive) {
          r.q('.mw-body').innerHTML = self.body();
          await r.wait(1400);
          var ext = r.q('#ext'), dd = r.q('#dd'), sub = r.q('#sub');
          await r.moveTo(ext, 18); await r.click();
          ext.classList.add('on'); dd.style.left = ext.offsetLeft + 'px'; dd.classList.add('show');
          await r.wait(700);
          var plc = dd.querySelector('[data-k="plc"]');
          await r.moveTo(plc, 30); plc.classList.add('on');
          // Untermenue rechts neben dem Menue, bei zu wenig Platz links davon (wie unter Windows)
          var right = dd.offsetLeft + dd.offsetWidth - 4, width = r.q('.mw-body').clientWidth;
          sub.style.left = (right + sub.offsetWidth <= width - 4 ? right : Math.max(4, dd.offsetLeft - sub.offsetWidth + 4)) + 'px'; sub.classList.add('show');
          await r.wait(1600);
          var item = sub.querySelector('[data-k="' + o.item + '"]');
          await r.moveTo(item, 40); item.classList.add('on'); await r.click();
          dd.classList.remove('show'); sub.classList.remove('show'); ext.classList.remove('on');
          r.q('#dock').classList.add('show');
          await r.wait(6500);
        }
      }
    };
  }
  var VS_MENU = DE ? ['Datei', 'Bearbeiten', 'Ansicht', 'Git', 'Projekt', 'Erstellen', 'Debuggen', 'Test', 'Extras', 'Erweiterungen', 'Fenster', 'Hilfe'] : ['File', 'Edit', 'View', 'Git', 'Project', 'Build', 'Debug', 'Test', 'Tools', 'Extensions', 'Window', 'Help'];
  S.WaysVs = idePlugin({
    d: { title: 'Line3 – Microsoft Visual Studio', icon: 'Icon.AppWindow', host: 'Visual Studio 2022', tall: true, status: '<span>' + (DE ? 'PLC# als Erweiterung (VSIX) · Menü Erweiterungen › PLC#' : 'PLC# as an extension (VSIX) · Extensions › PLC# menu') + '</span>' },
    menu: VS_MENU,
    ext: 9, item: 'sc', shot: 'StepChainViewer', frame: 4, toolIcon: 'Icon.ListCheck', toolName: DE ? 'StepChain-Diagnose' : 'StepChain Diagnostics'
  });
  // Projektmappe in Visual Studio (Nutzer 2026-12-31): die PLC#-Projektmappe steht als Projekt neben TwinCAT, HMI und Drive Manager 2
  // (docs/specs/ProjectExplorer.md M10), Symbole und Farben wie ProjectNodeIcons
  var VS_SLN = [['Icon.AppWindow', DE ? "Projektmappe 'Line3' (4 von 4 Projekten)" : "Solution 'Line3' (4 of 4 projects)", 0], ['Icon.Cpu', 'Line3 · TwinCAT', 1, '#8C8CE0'], ['Icon.File', 'Line3_HMI · TwinCAT HMI', 1, '#5BB98C'], ['Icon.File', 'DriveManager2 · Drive Manager 2', 1, '#E5C07B'],
    ['Icon.Books', DE ? 'Verpackungsanlage · PLC#' : 'Packaging line · PLC#', 1, '#4FA3E0', 'plc'],
    ['Icon.NetworkGlobe', DE ? 'Linie 3 – SPS (ADS)' : 'Line 3 – PLC (ADS)', 2, '#56B6C2'], ['Icon.Eye', DE ? 'Beobachtungstabellen' : 'Watch tables', 3, '#C678DD'], ['Icon.Table', 'Station 3', 4, '#56B6C2', 'table'], ['Icon.Table', DE ? 'Förderband' : 'Conveyor', 4, '#56B6C2'],
    ['Icon.Gauge', 'MotionPilot', 3, '#8C8CE0'], ['Icon.Bell', 'Messenger', 3, '#E5A04B'], ['Icon.Cpu', 'TIA-Project-1', 2, '#8C8CE0', 'tia']];
  function slnScene(o) {
    return {
      d: { title: 'Line3 – Microsoft Visual Studio', icon: 'Icon.AppWindow', host: 'Visual Studio 2022', tall: true, status: '<span>' + o.status + '</span>' }, dur: 12000,
      body: function () {
        return '<div class="ide sln"><div class="ide-menu">' + VS_MENU.map(function (m) { return '<span>' + esc(m) + '</span>'; }).join('') + '</div><div class="ide-main"><div class="ide-tree"><div class="sln-head">' + (DE ? 'Projektmappen-Explorer' : 'Solution Explorer') + '</div><div class="m-list">' +
          VS_SLN.map(function (x) { return '<div class="m-row' + (o.open || x[2] < 2 ? '' : ' hidden') + '"' + (x[4] ? ' data-k="' + x[4] + '"' : '') + ' style="padding-left:' + (6 + x[2] * 12) + 'px"><i' + (x[3] ? ' style="color:' + x[3] + '"' : '') + '>' + ic(x[0]) + '</i><span>' + esc(x[1]) + '</span></div>'; }).join('') +
          '</div></div><div class="ide-ed"></div></div><div class="ide-dock right" id="dock"><div class="ide-tab">' + ic(o.toolIcon) + esc(o.toolName) + '</div><img src="' + shot(o.shot, o.frame) + '" alt=""></div>' +
          (o.menu ? '<div class="m-menu sub" id="sub">' + menuRows(PLCM) + '</div>' : '') + '</div>';
      },
      run: async function (r) {
        while (r.alive) {
          r.q('.mw-body').innerHTML = this.body();
          await r.wait(1300);
          await o.steps(r);
          r.q('#dock').classList.add('show');
          await r.wait(6000);
        }
      }
    };
  }
  S.SolutionVs = slnScene({ status: DE ? 'PLC#-Projektmappe als Projekt neben TwinCAT, HMI und Drive Manager 2' : 'PLC# solution as a project next to TwinCAT, HMI and Drive Manager 2', shot: 'WatchTable', frame: 3, toolIcon: 'Icon.Eye', toolName: 'WatchTable – Station 3', steps: async function (r) {
    var plc = r.q('[data-k="plc"]');
    await r.moveTo(plc, 40); await r.click(); plc.classList.add('sel');
    var rows = r.qa('.sln .m-row.hidden');
    for (var i = 0; i < rows.length && r.alive; i++) { rows[i].classList.remove('hidden'); rows[i].classList.add('enter'); await r.wait(120); }
    await r.wait(1100);
    var table = r.q('[data-k="table"]');
    await r.moveTo(table, 50); plc.classList.remove('sel'); table.classList.add('sel'); await r.click(); await r.click();
  } });
  // TIA Explorer in Visual Studio: PLC# > TIA Portal Explorer, angedockt neben der Projektmappe mit PLC#- und HMI-Projekt
  S.TiaVs = slnScene({ open: true, menu: true, status: DE ? 'TIA Portal Explorer neben PLC#- und HMI-Projekt' : 'TIA Portal Explorer next to the PLC# and HMI projects', shot: 'TiaExplorer', frame: 1, toolIcon: 'Icon.Cpu', toolName: 'TIA Portal Explorer', steps: async function (r) {
    var spans = r.qa('.ide-menu span'), ext = spans[VS_MENU.length - 3], sub = r.q('#sub');
    await r.moveTo(ext, 18); await r.click();
    ext.classList.add('on'); sub.style.left = Math.min(ext.offsetLeft, r.q('.mw-body').clientWidth - sub.offsetWidth - 8) + 'px'; sub.classList.add('show');
    await r.wait(1300);
    var item = sub.querySelector('[data-k="tia"]');
    await r.moveTo(item, 40); item.classList.add('on'); await r.click();
    sub.classList.remove('show'); ext.classList.remove('on');
  } });
  S.WaysXae = idePlugin({
    d: { title: 'Line3 – TcXaeShell', icon: 'Icon.AppWindow', host: 'Beckhoff TwinCAT XAE Shell', tall: true, status: '<span>' + (DE ? 'Direkt in der TwinCAT XAE Shell · gleiche Erweiterung wie in Visual Studio' : 'Right inside the TwinCAT XAE Shell · same extension as in Visual Studio') + '</span>' },
    menu: DE ? ['Datei', 'Bearbeiten', 'Ansicht', 'Projekt', 'Erstellen', 'Debuggen', 'TwinCAT', 'SPS', 'Scope', 'Extras', 'Erweiterungen', 'Fenster', 'Hilfe'] : ['File', 'Edit', 'View', 'Project', 'Build', 'Debug', 'TwinCAT', 'PLC', 'Scope', 'Tools', 'Extensions', 'Window', 'Help'],
    ext: 10, item: 'wt', shot: 'WatchTable', frame: 3, toolIcon: 'Icon.Eye', toolName: 'WatchTable', badge: 'TwinCAT XAE'
  });

  // TIA Portal mit der Companion: dieselben Snippets in FUP, KOP und SCL (Popup am Cursor und angedocktes Fenster, echte Bilder)
  var SNIP_TIMEOUT = [DE ? '// Überwachung je Schritt' : '// Watchdog per step', 'tTimeout(IN := nStep = nLastStep, PT := T#5S);', 'IF tTimeout.Q THEN', '    nError := nStep;', '    nStep  := 900;', 'END_IF', 'nLastStep := nStep;'];
  function pickerHtml(ks) { return '<div class="m-pick" id="pick">' + ks.map(function (k) { return '<img src="' + shot('SnippetPicker', k) + '" data-k="' + k + '" alt="">'; }).join('') + '</div>'; }
  function relTop(r, el) { return relRect(r.q('.mw-body'), el).top; }
  function pickerShow(r, k) { var p = r.q('#pick'); p.querySelectorAll('img').forEach(function (img) { img.classList.toggle('on', +img.getAttribute('data-k') === k); }); p.classList.add('show'); }
  // FUP und KOP wie die Vorschau der Snippets im CodeSnippets-Fenster (gleiche Variablen): UND mit negiertem Eingang auf eine
  // Zuweisung bzw. Oeffner, TON und Spule
  function fbdSvg() {
    return '<svg class="tia-svg" viewBox="0 0 460 92" preserveAspectRatio="xMinYMid meet"><text x="112" y="29" class="end">"Start_Button"</text><text x="112" y="50" class="end">"Air_Pressure_OK"</text><text x="112" y="71" class="end">"Fault_Active"</text>' +
      '<path d="M118 25.5H152M118 46.5H152M118 67.5H143M206 46.5H300"/><rect x="152" y="8" width="54" height="76" rx="6"/><circle cx="147.5" cy="67.5" r="4"/><text x="179" y="51" class="op">&amp;</text>' +
      '<rect x="300" y="24" width="52" height="44" rx="6"/><text x="326" y="49" class="op">=</text><text x="326" y="16" class="mid">"Conveyor_Release"</text></svg>';
  }
  function ladSvg() {
    return '<svg class="tia-svg" viewBox="0 0 460 92" preserveAspectRatio="xMinYMid meet"><path class="rail" d="M8 6V86"/><path d="M8 48H60M72 48H180M236 48H352M372 48H440M166 68H180M236 68H248"/><path class="sym" d="M61 38V58M71 38V58M58 58L74 38M357 38q-6 10 0 20M367 38q6 10 0 20"/>' +
      '<text x="66" y="30" class="mid">"Door_Closed"</text><text x="208" y="9" class="mid inst">#Door_Timer</text><rect x="180" y="13" width="56" height="70" rx="6"/><path class="head" d="M180 36V19a6 6 0 0 1 6-6H230a6 6 0 0 1 6 6V36Z"/>' +
      '<text x="208" y="23" class="op small">TON</text><text x="208" y="33" class="mid dim">Time</text><text x="185" y="51">IN</text><text x="185" y="71">PT</text><text x="231" y="51" class="end">Q</text><text x="231" y="71" class="end">ET</text>' +
      '<text x="162" y="71" class="end lit">T#2s</text><text x="252" y="71">...</text><text x="362" y="30" class="mid">"Warning_Lamp"</text></svg>';
  }
  // FUP und KOP lassen sich nicht als Text einfuegen (CodeSnippetManager.Search zeigt sie im Popup nicht): per Drag & Drop aus
  // dem angedockten CodeSnippets-Fenster (echte Bilder 5 = FUP, 4 = KOP gewaehlt); SCL ueber das Popup am Cursor
  S.WaysTia = {
    d: { title: 'Line3_Infeed – TIA Portal', icon: 'Icon.Cpu', host: 'TIA Portal + Companion', tall: true, status: '<span>' + (DE ? 'Companion im Infobereich · Snippets in FUP, KOP und SCL' : 'Companion in the tray · snippets in FBD, LAD and SCL') + '</span><span id="lang"></span>' }, dur: 26000,
    blocks: [['FB_Conveyor [FB2]', DE ? 'FUP' : 'FBD', 5, 0.75, DE ? 'Freigabe Förderband' : 'Conveyor release'], ['FB_Door [FB3]', DE ? 'KOP' : 'LAD', 4, 0.82, DE ? 'Warnlampe Tür' : 'Door warning lamp'], ['FB_Station [FB1]', 'SCL']],
    body: function () {
      var tree = [['Icon.Cpu', 'PLC_Line3 [CPU 1516F]', 0], ['Icon.Folder', DE ? 'Programmbausteine' : 'Program blocks', 1], ['Icon.File', 'Main [OB1]', 2], ['Icon.File', 'FB_Station [FB1]', 2, 2], ['Icon.File', 'FB_Conveyor [FB2]', 2, 0], ['Icon.File', 'FB_Door [FB3]', 2, 1], ['Icon.Folder', DE ? 'PLC-Variablen' : 'PLC tags', 1]];
      return '<div class="ide"><div class="ide-main tia"><div class="ide-tree"><div class="m-list">' + tree.map(function (x) { return '<div class="m-row"' + (x[3] !== undefined ? ' data-b="' + x[3] + '"' : '') + ' style="padding-left:' + (6 + x[2] * 12) + 'px">' + ic(x[0]) + '<span>' + esc(x[1]) + '</span></div>'; }).join('') + '</div></div>' +
        '<div class="ide-ed tia-ed"><div class="tia-head"><b id="bn"></b><span class="m-pill p-acc" id="bl"></span></div><div id="pane"></div></div></div>' +
        '<div class="tia-dock" id="dock"><div class="ide-tab">' + ic('Icon.Code') + 'CodeSnippets – Companion</div><div class="tia-shot"><img src="' + shot('CodeSnippets', 5) + '" data-k="5" class="on" alt=""><img src="' + shot('CodeSnippets', 4) + '" data-k="4" alt=""></div></div>' + pickerHtml([1, 2]) + '</div>';
    },
    open: function (r, k) {
      var b = S.WaysTia.blocks[k];
      r.qa('.ide-tree .m-row').forEach(function (x) { x.classList.toggle('sel', x.getAttribute('data-b') === String(k)); });
      r.q('#bn').textContent = b[0]; r.q('#bl').textContent = b[1]; r.q('#lang').textContent = b[1];
      r.q('#pane').innerHTML = k === 2 ? codeHtml(['REGION Clamp', '    #bClamp := #nStep = 20;', 'END_REGION', '', '', '', '', '', '', '', 'REGION Outputs', '    "Q_Clamp" := #bClamp;', 'END_REGION'])
        : [1, 2].map(function (n) { return '<div class="tia-net"><b>' + (DE ? 'Netzwerk ' : 'Network ') + n + ':' + (n === 1 ? ' ' + esc(b[4]) : '') + '</b><div class="area"><div class="ph"></div></div></div>'; }).join('');
    },
    // Snippet im angedockten Fenster anklicken und ins erste Netzwerk ziehen
    drop: async function (r, k, draw) {
      var b = S.WaysTia.blocks[k], dock = r.q('#dock'), body = r.q('.mw-body');
      r.qa('#dock img').forEach(function (img) { img.classList.toggle('on', +img.getAttribute('data-k') === b[2]); });
      var shotEl = r.q('#dock .tia-shot'), y = shotEl.offsetTop + shotEl.offsetHeight * b[3];
      await r.moveTo(dock, dock.offsetWidth * 0.14, y); await r.click();
      await r.wait(300);
      var drag = document.createElement('div');
      drag.className = 'm-drag'; drag.textContent = b[4];
      drag.style.left = (dock.offsetLeft + 30) + 'px'; drag.style.top = (dock.offsetTop + y - 10) + 'px';
      body.appendChild(drag);
      var area = r.q('.tia-net .area');
      await r.wait(120);
      var ar = relRect(body, area);
      drag.style.left = (ar.left + 40) + 'px'; drag.style.top = (ar.top + 30) + 'px';
      await r.moveTo(area, 50, 40);
      await r.wait(300);
      drag.style.opacity = '0';
      area.innerHTML = draw(); area.classList.add('drawn');
      // Fenster zur Seite, damit das eingefuegte Netzwerk ganz zu sehen ist
      dock.classList.remove('show');
      await r.wait(2600);
      drag.remove();
    },
    run: async function (r) {
      var self = S.WaysTia;
      while (r.alive) {
        r.q('.mw-body').innerHTML = self.body();
        // FUP: CodeSnippets angedockt, „Freigabe Förderband“ ins Netzwerk ziehen
        self.open(r, 0);
        await r.wait(1000);
        r.q('#dock').classList.add('show');
        await r.wait(1200);
        await self.drop(r, 0, fbdSvg);
        // KOP: anderer Baustein, „Warnlampe Tür“
        await r.moveTo(r.q('.ide-tree [data-b="1"]'), 40); await r.click();
        self.open(r, 1);
        r.q('#dock').classList.add('show');
        await r.wait(1100);
        await self.drop(r, 1, ladSvg);
        // SCL: Zeile anklicken, Strg+Alt+Umschalt+#, „time“ → Schritt mit Timeout (Popup der Companion)
        await r.moveTo(r.q('.ide-tree [data-b="2"]'), 40); await r.click();
        self.open(r, 2);
        await r.wait(900);
        var ln = r.qa('#pane .ln'), pick = r.q('#pick');
        await r.moveTo(ln[3], 60, 10); await r.click();
        caretAt(r, ln[3]);
        await keys(r, ['Ctrl', 'Alt', 'Shift', '#']);
        pick.style.left = '30%'; pick.style.top = (relTop(r, ln[3]) + 20) + 'px';
        pickerShow(r, 1);
        await r.wait(1800);
        pickerShow(r, 2);
        await r.wait(1800);
        await keys(r, ['Enter'], 300);
        pick.classList.remove('show');
        caretAt(r, null);
        for (var j = 0; j < SNIP_TIMEOUT.length; j++) { ln[3 + j].querySelector('span').innerHTML = hl(SNIP_TIMEOUT[j]); ln[3 + j].classList.add('add', 'hl'); await r.wait(140); }
        await r.wait(3600);
      }
    }
  };

  // ---------- Mehrere Ansichten je Tool ----------
  // { shots: true, from, to, ms, fade, total, en, de, d } = echte Bilder from..to (1-basiert) unter einem Chip; ms/fade als Zahl oder
  // je Bild als Liste, total = Bildfolge wiederholen bis zu dieser Dauer (Blinken); { scene: 'Id', ms, en, de } = Szene.
  var CMP = { icon: 'Icon.Exchange', host: 'Companion' };
  // Arbeitsweisen direkt unter dem Hero: TIA Portal zuerst, dann Visual Studio, XAE, Companion (echte Bilder, Fensterrahmen im Bild)
  V.Ways = [{ scene: 'WaysTia', en: 'TIA Portal: FBD, LAD, SCL', de: 'TIA Portal: FUP, KOP, SCL' },
    { scene: 'WaysVs', en: 'Visual Studio', de: 'Visual Studio' }, { scene: 'WaysXae', en: 'Beckhoff TwinCAT XAE', de: 'Beckhoff TwinCAT XAE' },
    { shots: true, src: 'Companion', ms: [3400, 2600, 6000], fade: 0.5, cur: [[12.1, 13.4, 'click'], [12.1, 26.7, 'click', 0.3]], en: 'Companion standalone', de: 'Companion eigenständig', d: { bare: true } }];
  // Case-Of Refresh (Nutzer 2026-12-31): lange Kette mit lauter Einsen in Schritten von 1, dann eigene Schrittweite mit erkannter
  // Schrittvariable und nachgezogenen Spruengen, dazu die echte Vorschau (tools/ProductShots/CaseOfRefreshShots.cs).
  // Verhalten wie CaseRefresher: relative Spruenge (nStep + 1) bleiben, absolute folgen ihrem Schritt.
  function caseRow(k, text) { return '    §' + k + '§: // ' + text; }
  var CASE_LONG = (DE ? ['Grundstellung', 'Teil anfordern', 'Teil da', 'Stopper zu', 'Spannen', 'Spanndruck prüfen', 'Achse X vor', 'Spindel an', 'Bohren', 'Bohrer zurück', 'Spindel aus', 'Späne abblasen', 'Achse X zurück', 'Bohrung messen', 'Ergebnis speichern', 'Lösen', 'Stopper auf', 'Teil ausfördern', 'Zähler erhöhen', 'Zyklus fertig']
    : ['Home position', 'Request part', 'Part present', 'Close stopper', 'Clamp part', 'Check pressure', 'Axis X forward', 'Spindle on', 'Drill', 'Retract drill', 'Spindle off', 'Blow off chips', 'Axis X back', 'Measure hole', 'Save result', 'Unclamp', 'Open stopper', 'Move part out', 'Count part', 'Cycle done']);
  var CASE_ACT = ['bHome := TRUE;', 'bRequest := TRUE;', 'bRequest := FALSE;', 'bStopper := TRUE;', 'bClamp := TRUE;', 'bCheck := TRUE;', 'bAxisFwd := TRUE;', 'bSpindle := TRUE;', 'bDrill := TRUE;', 'bDrill := FALSE;', 'bSpindle := FALSE;', 'bBlowOff := TRUE;', 'bAxisFwd := FALSE;', 'bMeasure := TRUE;', 'bSave := TRUE;', 'bClamp := FALSE;', 'bStopper := FALSE;', 'bConveyor := TRUE;', 'nParts := nParts + 1;', 'bConveyor := FALSE;'];
  var CASE_LONG_LINES = ['CASE nStep OF'].concat(CASE_LONG.reduce(function (list, text, i) {
    return list.concat([caseRow(i + 1, text), '        ' + CASE_ACT[i], '        nStep := ' + (i < 19 ? 'nStep + 1' : '1') + ';']);
  }, []), ['END_CASE']);
  var CASE_OLD = { 1: 10, 2: 15, 3: 22, 4: 25, 5: 15, 6: 22, 7: 25, 8: 10 }, CASE_NEW = { 1: 10, 2: 20, 3: 30, 4: 40, 5: 20, 6: 30, 7: 40, 8: 10 };
  var CASE_JUMP_LINES = ['CASE nStep OF', caseRow(1, DE ? 'Auf Start warten' : 'Wait for start'), '        IF bStart THEN', '            nStep := §5§;', '        END_IF',
    caseRow(2, DE ? 'Teil spannen' : 'Clamp part'), '        bClamp := TRUE;', '        IF bClamped THEN', '            nStep := §6§;', '        END_IF',
    caseRow(3, DE ? 'Bohren' : 'Drill'), '        bDrill := TRUE;', '        IF tDrill.Q THEN', '            nStep := §7§;', '        END_IF',
    caseRow(4, DE ? 'Lösen' : 'Unclamp'), '        bClamp := FALSE;', '        nStep := §8§;', 'END_CASE'];
  // Zeile in der Ansicht halten (lange Ketten, niedrige Ansicht am Smartphone)
  function follow(r, ln) {
    var body = r.q('.mw-body'), code = r.q('.m-code'), y = ln.offsetTop - body.clientHeight * 0.55;
    code.style.transform = 'translateY(' + -Math.max(0, Math.min(y, code.offsetHeight - body.clientHeight)) + 'px)';
  }
  async function caseSelect(r, step) {
    var ln = r.qa('.ln');
    await r.moveTo(ln[0], 60, 10); await r.click();
    for (var i = 0; i < ln.length && r.alive; i++) {
      ln[i].classList.add('sel');
      if (i % 4 === 0 || i === ln.length - 1) follow(r, ln[i]);
      await r.wait(step);
    }
    r.cursor().style.opacity = '0';
    await r.wait(500);
    follow(r, ln[0]);
    await r.wait(500);
    await keys(r, ['Ctrl', 'Alt', 'Shift', 'R'], 350);
    return ln;
  }
  function caseStatus(inc) { return '<span id="cs">' + (DE ? 'Schrittkette markiert' : 'Step chain selected') + '</span><span>' + (DE ? 'Schrittweite ' : 'Increment ') + inc + '</span>'; }
  S.CaseChain = {
    d: { title: 'FB_Station.TcPOU', icon: 'Icon.Sort', host: 'Visual Studio / XAE', tall: true, status: caseStatus(1) }, dur: 15500,
    body: function () { var one = {}; for (var i = 1; i <= 20; i++) one[i] = 1; return codeHtml(CASE_LONG_LINES, one); },
    run: async function (r) {
      while (r.alive) {
        r.q('.mw-body').innerHTML = S.CaseChain.body();
        r.q('.m-code').classList.add('cs');
        r.q('#cs').textContent = DE ? '20 Schritte, alle mit Nummer 1' : '20 steps, all numbered 1';
        await r.wait(1500);
        await caseSelect(r, 26);
        for (var i = 1; i <= 20 && r.alive; i++) {
          var n = r.q('[data-k="' + i + '"]'), ln = n.closest('.ln');
          follow(r, ln);
          n.textContent = i; flash(n);
          await r.wait(150);
        }
        r.qa('.ln').forEach(function (l) { l.classList.remove('sel'); });
        r.q('#cs').innerHTML = '<span class="ok">' + (DE ? 'Schritte 1 bis 20' : 'Steps 1 to 20') + '</span>';
        await toast(r, DE ? '20 Schritte neu nummeriert' : '20 steps renumbered', 2200);
        follow(r, r.qa('.ln')[0]);
        await r.wait(2200);
      }
    }
  };
  S.CaseJumps = {
    d: { title: 'FB_Station.TcPOU', icon: 'Icon.Sort', host: 'Visual Studio / XAE', tall: true, status: caseStatus(10) }, dur: 17000,
    body: function () { return codeHtml(CASE_JUMP_LINES, CASE_OLD); },
    run: async function (r) {
      function note(ln, html, cls) { ln.insertAdjacentHTML('beforeend', '<em class="cs-note ' + cls + '">' + html + '</em>'); }
      while (r.alive) {
        r.q('.mw-body').innerHTML = S.CaseJumps.body();
        r.q('.m-code').classList.add('cs', 'tight');
        r.qa('.ln > span').forEach(function (s) { s.innerHTML = s.innerHTML.replace(/\bnStep\b/g, '<span class="cs-var">nStep</span>'); });
        r.q('#cs').textContent = DE ? '4 Schritte: 10, 15, 22, 25' : '4 steps: 10, 15, 22, 25';
        await r.wait(1300);
        var ln = await caseSelect(r, 40);
        ln.forEach(function (l) { l.classList.remove('sel'); });
        // 1. Variable zwischen CASE und OF erkannt
        ln[0].querySelector('.cs-var').classList.add('on');
        note(ln[0], ic('Icon.Check') + (DE ? 'Schrittvariable erkannt' : 'Step variable detected'), 'var');
        await r.wait(1700);
        // 2. Schritte
        for (var i = 1; i <= 4 && r.alive; i++) {
          var n = r.q('[data-k="' + i + '"]');
          follow(r, n.closest('.ln'));
          n.textContent = CASE_NEW[i]; flash(n);
          await r.wait(380);
        }
        await r.wait(500);
        // 3. Spruenge derselben Variable ziehen mit
        var jumps = ['5', '6', '7'];
        for (var j = 0; j < jumps.length && r.alive; j++) {
          var t = r.q('[data-k="' + jumps[j] + '"]'), line = t.closest('.ln');
          follow(r, line);
          line.querySelector('.cs-var').classList.add('on');
          t.textContent = CASE_NEW[jumps[j]]; flash(t);
          note(line, (DE ? 'Sprung ' : 'Jump ') + CASE_OLD[jumps[j]] + ' → ' + CASE_NEW[jumps[j]], 'jump');
          await r.wait(800);
        }
        r.q('#cs').innerHTML = '<span class="ok">' + (DE ? '4 Schritte: 10, 20, 30, 40' : '4 steps: 10, 20, 30, 40') + '</span>';
        await toast(r, DE ? '3 Schritte neu nummeriert, 3 Sprünge angepasst' : '3 steps renumbered, 3 jumps updated', 2600);
        await r.wait(2000);
      }
    }
  };
  // Popup vor dem Ersetzen (Nutzer 2026-12-31: nur die Liste der Aenderungen): Das Kuerzel oeffnet es ueber dem Editor, es listet jeden Schritt
  // und Sprung alt → neu (CaseOfRefreshShots Bild 1: Schrittweite 1, Bild 2: 10); Uebernehmen schreibt in den Code.
  S.CasePreview = {
    d: { title: 'FB_Station.TcPOU', icon: 'Icon.Sort', host: 'Visual Studio / XAE', tall: true, status: '<span id="cs"></span><span>' + (DE ? 'Vorschau abschaltbar' : 'Preview can be turned off') + '</span>' }, dur: 16000,
    body: function () {
      return codeHtml(CASE_JUMP_LINES, CASE_OLD) + '<div class="cs-dlg">' + [1, 2].map(function (k) { return '<img src="' + shot('CaseOfRefresh', k) + '" alt="">'; }).join('') + '</div>';
    },
    run: async function (r) {
      // Lage in Prozent des Bildes, wie die Marken aus ShotKit.Mark
      function point(img, x, y) { var b = relRect(r.q('.mw-body'), img); return r.moveTo(img, b.width * x / 100, b.height * y / 100); }
      while (r.alive) {
        r.q('.mw-body').innerHTML = this.body();
        r.q('.m-code').classList.add('cs', 'tight');
        var state = r.q('#cs');
        state.textContent = DE ? '4 Schritte: 10, 15, 22, 25' : '4 steps: 10, 15, 22, 25';
        await r.wait(800);
        var ln = await caseSelect(r, 30), dlg = r.q('.cs-dlg'), img = r.qa('.cs-dlg img');
        img[0].classList.add('on');
        dlg.classList.add('show');
        await r.wait(2400);
        r.cursor().style.opacity = '';
        await point(img[0], DE ? 21.3 : 19.7, 16.1); await r.click();
        await r.wait(400);
        img[1].classList.add('on');
        await r.wait(3400);
        await point(img[1], 71.9, 93.6); await r.click();
        dlg.classList.remove('show');
        ln.forEach(function (l) { l.classList.remove('sel'); });
        for (var k = 1; k <= 8; k++) { var n = r.q('[data-k="' + k + '"]'); if (CASE_OLD[k] !== CASE_NEW[k]) { n.textContent = CASE_NEW[k]; flash(n); } }
        state.innerHTML = '<span class="ok">' + (DE ? '4 Schritte: 10, 20, 30, 40' : '4 steps: 10, 20, 30, 40') + '</span>';
        await toast(r, DE ? '3 Schritte neu nummeriert, 3 Sprünge angepasst' : '3 steps renumbered, 3 jumps updated', 2400);
        await r.wait(1500);
      }
    }
  };
  V.CaseOfRefresh = [{ scene: 'CaseChain', en: 'Renumber by shortcut', de: 'Neu nummerieren per Kürzel' }, { scene: 'CaseJumps', en: 'Own increment, jumps follow', de: 'Eigene Schrittweite, Sprünge ziehen mit' },
    { scene: 'CasePreview', en: 'Preview as a popup (optional)', de: 'Vorschau als Popup (optional)' }];
  // Aktionshistorie (Nutzer 2026-12-31): Knopf oben rechts in der Companion mit dem Popup, dann als angedocktes Fenster (ActionHistoryShots)
  V.ActionHistory = [{ shots: true, from: 1, to: 5, ms: [2800, 2400, 2200, 3000, 3600], fade: 0.25, cur: [[83.8, 3, 'click', 0.4], [82.3, 16, 'hover', 0.4], [82.3, 16, 'click', 0.3], [93.7, 7.1, 'click', 0.4]], en: 'Popup in the Companion', de: 'Popup in der Companion', d: { bare: true } },
    { shots: true, from: 6, to: 8, ms: [2800, 2200, 4200], fade: 0.25, cur: [[85.4, 25.6, 'hover', 0.4], [85.4, 25.6, 'click', 0.3]], en: 'Docked window', de: 'Angedocktes Fenster' }];
  // Deklarationen (Nutzer 2026-12-31): Tabelle über dem Code, online mit vorbereiteten Werten und Aufleuchten, dann abgedockt
  V.DeclarationEditor = [{ shots: true, from: 1, to: 7, ms: [2800, 2600, 2600, 450, 2200, 450, 3000], fade: [0.35, 0.35, 0.2, 0.08, 0.5, 0.08, 0.5], cur: [[32.5, 2.7, 'click', 0.4], [57.4, 44.6, 'click', 0.5]], en: 'Online above the code', de: 'Online über dem Code',
    d: { title: 'FB_Station.TcPOU – ' + (DE ? 'Baustein-Editor' : 'POU Editor'), icon: 'Icon.Edit', host: 'Companion' } },
    { shots: true, from: 8, to: 12, ms: [2800, 450, 2400, 450, 3600], fade: [0.4, 0.08, 0.5, 0.08, 0.5], en: 'Undocked window', de: 'Abgedocktes Fenster' }];
  V.CodeSnippets = [{ shots: true, ms: 2800, en: 'SCL, C#, XML, LAD, FBD, networks', de: 'SCL, C#, XML, KOP, FUP, Netzwerke', d: { title: 'CodeSnippets', icon: 'Icon.Code', host: 'Companion' } },
    { scene: 'SnipKey', en: 'Ctrl+Alt+Shift+# at the cursor', de: 'Strg+Alt+Umschalt+# am Cursor' }, { scene: 'CodeSnippets', en: 'Drag & drop into the editor', de: 'Drag & Drop in den Editor' }];
  // Echter Editor (PouEditorShots): offline, online mit Werten im Code (Schritt 10, 20, 30), geteilt, Seitenleiste
  var POU = { title: 'FB_Station.TcPOU – ' + (DE ? 'Baustein-Editor' : 'POU Editor'), icon: 'Icon.Edit', host: 'Companion' };
  V.PouEditor = [{ shots: true, from: 1, to: 4, ms: [3000, 2800, 2000, 3000], fade: 0.35, cur: [[32.5, 2.7, 'click', 0.45], null, null, [28.1, 2.7, 'click', 0.55]], en: 'Online: values in the code', de: 'Online: Werte im Code', d: POU },
    { shots: true, from: 5, to: 7, ms: [3600, 2800, 4600], fade: 0.4, cur: [[21.9, 2.7, 'click', 0.55], [38.6, 2.7, 'click', 0.5]], en: 'Split view & side panel', de: 'Geteilte Ansicht & Seitenleiste' },
    { scene: 'PouIntelli', en: 'IntelliSense', de: 'IntelliSense' }];
  V.StFormatter = [{ scene: 'StFormatter', en: 'TIA Portal', de: 'TIA Portal' }, { scene: 'StFormatterXae', en: 'TwinCAT XAE', de: 'TwinCAT XAE' }];
  V.CodeCompare = [{ shots: true, ms: 5200, d: { title: 'Code Compare – Maschine_01 ↔ Maschine_02', icon: CMP.icon, host: CMP.host } }];
  V.BlockDoc = [{ shots: true, ms: 5200, d: { title: 'Create documentation – Maschine_01', icon: 'Icon.FileText', host: 'Companion' } }];
  V.RegionExplorer = [{ scene: 'RegionExplorer', en: 'Click jumps to the code', de: 'Klick springt zur Stelle' },
    { shots: true, ms: 5000, en: 'Regions & step chains', de: 'Regionen & Schrittketten', d: { title: 'RegionExplorer', icon: 'Icon.ListTree', host: 'Visual Studio' } }];
  // Bildfolgen mit Mauszeiger (Lage aus ShotKit.Mark beim Rendern, EN und DE verschieden breite Knoepfe)
  var TIAH = { title: 'TIA Hardware', icon: 'Icon.Monitor', host: 'Companion' };
  V.TiaHardware = [{ shots: true, from: 1, to: 4, ms: [3400, 3600, 3000, 4400], fade: 0.5, en: 'Online & IO addresses', de: 'Online & EA-Adressen', d: TIAH,
    cur: { en: [[63.1, 2.6, 'click'], [1.7, 57.4, 'click'], [8.8, 74.5, 'hover', 0.4], [18.2, 2.6, 'click', 0.55]], de: [[66.8, 2.6, 'click'], [1.7, 57.4, 'click'], [8.8, 74.5, 'hover', 0.4], [18.4, 2.6, 'click', 0.55]] } },
    { shots: true, from: 5, to: 7, ms: [1500, 1500, 4800], fade: [0.5, 0.35, 0.35], en: 'Project ↔ PROFINET scan', de: 'Projekt ↔ PROFINET-Scan' },
    { shots: true, from: 8, to: 9, ms: 500, fade: 0.12, total: 4500, en: 'Blink device LED', de: 'Geräte-LED blinken' }];
  V.StepChainViewer = [{ shots: true, ms: [3600, 1500, 1400, 1600, 1400, 1800, 1400, 5200], fade: [0.6, 0.4, 0.25, 0.25, 0.25, 0.25, 0.25, 0.25], cur: [[81.3, 5.6, 'click']],
    d: { title: 'StepChain Diagnostics – FB_Station', icon: 'Icon.ListCheck', host: 'Companion' } }];
  V.WatchTable = [{ shots: true, from: 1, to: 7, ms: [1500, 420, 1100, 420, 1500, 420, 1600], fade: [0.35, 0.08, 0.5, 0.08, 0.5, 0.08, 0.5], cur: [null, null, null, null, [89.2, 3.5, 'click', 0.2]],
    en: 'Online: values flash on change', de: 'Online: Werte leuchten bei Änderung' }, { shots: true, from: 8, to: 8, ms: 3200, en: 'Several tables', de: 'Mehrere Tabellen' }];
  var QD = { title: 'QuickDashboard', icon: 'Icon.Dashboard', host: 'Companion' };
  V.QuickDashboard = [{ shots: true, from: 1, to: 3, ms: [3200, 3400, 3400], fade: 0.6, cur: [null, null, [84.7, 3.5, 'click', 0.5]], en: 'Small dashboards', de: 'Kleine Dashboards', d: QD },
    { shots: true, from: 4, to: 4, ms: 4200, en: 'Designer', de: 'Designer' },
    { shots: true, from: 5, to: 5, ms: 5400, en: 'Widgets on the desktop', de: 'Widgets auf dem Desktop', d: { title: DE ? 'Desktop – Widgets' : 'Desktop – widgets', icon: 'Icon.Dashboard', host: 'QuickDashboard' } },
    { shots: true, from: 6, to: 6, ms: 5400, en: 'Widgets while programming', de: 'Widgets beim Programmieren', d: { title: DE ? 'Desktop – Editor mit Widgets' : 'Desktop – editor with widgets', icon: 'Icon.Dashboard', host: 'QuickDashboard' } }];
  // Nutzer 2026-12-22: MotionPilot, TCP/IP-Chat und die Zweige im Projektmappen-Explorer
  V.MotionPilot = [{ shots: true, from: 1, to: 6, ms: [2800, 1900, 1900, 900, 900, 2200], fade: 0.3, en: 'Control panel: jog', de: 'Steuertafel: Tippen', d: { title: 'MotionPilot – TO_Lift_Z', icon: 'Icon.Gauge', host: 'Companion' },
    cur: { en: [[35.3, 37.1, 'click', 0.4], [44.6, 19, 'click', 0.2], [22.6, 46.5, 'hover', 0.2], [28.5, 46.5, 'hover', 0.05], [34.4, 46.5, 'hover', 0.05], [40.3, 46.5, 'hover', 0.05]],
      de: [[35.9, 37.1, 'click', 0.4], [46.2, 19, 'click', 0.2], [22.6, 46.5, 'hover', 0.2], [28.5, 46.5, 'hover', 0.05], [34.4, 46.5, 'hover', 0.05], [40.3, 46.5, 'hover', 0.05]] } },
    { shots: true, from: 7, to: 9, ms: [2400, 2600, 3000], fade: 0.3, cur: [[38.8, 53.8, 'click', 0.4], [38.8, 53.8, 'hover']], en: 'Move to a position', de: 'Position anfahren' },
    { shots: true, from: 10, to: 14, ms: [2600, 2000, 2000, 2000, 3800], fade: 0.3, cur: [[7.8, 39.8, 'click', 0.4]], en: 'Sequence with travel times', de: 'Sequenz mit Fahrzeiten' },
    { shots: true, from: 15, to: 16, ms: [3800, 5200], fade: 0.4, cur: { en: [[6.6, 96.3, 'click', 0.5]], de: [[5.7, 96.3, 'click', 0.5]] }, en: 'Status and load identification', de: 'Status und Lasterkennung' },
    { shots: true, from: 17, to: 20, ms: [1300, 1900, 2200, 5200], fade: 0.2, cur: [null, [12.3, 73.2, 'click', 0.1], [62.8, 85.1, 'click', 0.1]], en: 'Live scopes', de: 'Live-Scopes' },
    { shots: true, from: 21, to: 22, ms: [3400, 5600], fade: 0.4, cur: { en: [[33.2, 91.6, 'click', 0.5]], de: [[32.9, 91.6, 'click', 0.5]] }, en: 'XY chart: following error over position', de: 'XY-Diagramm: Schleppabstand über Position' },
    { shots: true, from: 23, to: 25, ms: [3000, 3800, 4600], fade: 0.35, cur: { en: [[8.9, 36.1, 'click', 0.4], [37.8, 7.9, 'click', 0.5]], de: [[8.9, 36.1, 'click', 0.4], [38.1, 7.9, 'click', 0.5]] }, en: 'Configuration and all values', de: 'Konfiguration und alle Werte' },
    // Virtuelle Achse der TwinCAT-Runtime (tools/ProductShots/MotionPilotNcShots.cs)
    { shots: true, from: 26, to: 29, ms: [2600, 2600, 4600, 4600], fade: 0.35, d: { title: 'MotionPilot – PlcSharp_Virtual', icon: 'Icon.Gauge', host: 'Companion' },
      cur: { en: [[22.6, 46.5, 'hover', 0.3], [38.4, 46.5, 'hover', 0.2], [26.4, 7.9, 'click', 0.5]], de: [[22.6, 51.1, 'hover', 0.3], [38.4, 51.1, 'hover', 0.2], [26.4, 7.9, 'click', 0.5]] }, en: 'TwinCAT NC axis', de: 'TwinCAT-NC-Achse' }];
  V.TcpChat = [{ shots: true, from: 1, to: 5, ms: [2400, 2800, 700, 2800, 4400], fade: 0.25, en: 'Query a scanner', de: 'Scanner abfragen', d: { title: DE ? 'TCP/IP-Chat' : 'TCP/IP Chat', icon: 'Icon.Send', host: 'Companion' },
    cur: { en: [[2.6, 3.5, 'click', 0.35], [95.3, 96.1, 'click', 0.4]], de: [[2.6, 3.5, 'click', 0.35], [94.4, 96.1, 'click', 0.4]] } },
    { shots: true, from: 6, to: 8, ms: [2800, 2600, 4800], fade: 0.25, cur: [[2.6, 89.3, 'click', 0.4], [28.1, 89.3, 'click', 0.4]], en: 'Control characters and HEX', de: 'Sonderzeichen und HEX' },
    { shots: true, from: 9, to: 11, ms: [3000, 3000, 4800], fade: 0.3, cur: { en: [null, [95.3, 96.1, 'click', 0.5]], de: [null, [94.4, 96.1, 'click', 0.5]] }, en: 'TCP server', de: 'TCP-Server' },
    { shots: true, from: 12, to: 13, ms: [3000, 4000], fade: 0.25, cur: [[71.7, 59.7, 'click', 0.5]], en: 'New connection with ping', de: 'Neue Verbindung mit Ping' }];
  V.ProjectExplorer = [{ shots: true, from: 1, to: 4, ms: [3000, 3600, 3600, 4000], fade: 0.35, cur: [[13.7, 64.9, 'click', 0.5], [12, 86.7, 'click', 0.6], [13.6, 27.5, 'click', 0.6]], en: 'Tools below the PLC connection', de: 'Tools unter der SPS-Verbindung', d: { bare: true } },
    { shots: true, from: 4, to: 5, ms: [2200, 4600], fade: 0.3, cur: [[15.4, 13.3, 'click', 0.3]], en: 'One filter for all branches', de: 'Ein Filter für alle Zweige' },
    { shots: true, from: 6, to: 6, ms: 5000, cur: [[14.9, 43.1, 'hover', 0.1]], en: 'Commands by right-click', de: 'Befehle per Rechtsklick' }, { scene: 'SolutionVs', en: 'In the Visual Studio solution', de: 'In der Projektmappe von Visual Studio' }];
  V.TiaExplorer = [{ scene: 'TiaVs', en: 'In Visual Studio', de: 'In Visual Studio' },
    { shots: true, from: 2, to: 3, ms: [3000, 5600], fade: 0.35, cur: [[9.1, 49.3, 'click', 0.6]], en: 'In the Companion', de: 'In der Companion', d: { bare: true } }];
  // PLC# Messenger (Nutzer 2026-12-26: keine Konfigurationsansicht): drei Meldungen aktivieren, dann kommen sie über
  // SPS-Variablen am PC (unten rechts) und auf dem Homescreen des Smartphones an (Nutzer 2026-12-31)
  var MSG = [
    { name: DE ? 'Öltemperatur zu hoch' : 'Oil temperature too high', expr: '{GVL.fOilTemp} > 80', v: 'GVL.fOilTemp', from: '74.1', to: '82.4', text: DE ? 'Öltemperatur 82,4 °C an Presse 1' : 'Oil temperature 82.4 °C on press 1' },
    { name: DE ? 'Magazin leer' : 'Magazine empty', expr: 'NOT {GVL.bPartPresent}', v: 'GVL.bPartPresent', from: 'TRUE', to: 'FALSE', text: DE ? 'Magazin 2 ist leer – bitte nachfüllen' : 'Magazine 2 is empty – please refill' },
    { name: DE ? 'Schrittkette steht' : 'Step chain stopped', expr: '{MAIN.tStep.Q}', v: 'MAIN.tStep.Q', from: 'FALSE', to: 'TRUE', text: DE ? 'Station 3 wartet in Schritt 30' : 'Station 3 is waiting in step 30' }
  ];
  var MSG_STATUS = '<span>' + (DE ? 'Meldungen aus SPS-Variablen · TwinCAT und TIA Portal' : 'Messages from PLC variables · TwinCAT and TIA Portal') + '</span>';
  function msgVars() {
    return '<div class="msg-vars"><b>' + ic('Icon.Cpu') + (DE ? 'SPS' : 'PLC') + '</b>' + MSG.map(function (m, i) { return '<div class="msg-var" data-v="' + i + '"><span>' + m.v + '</span><i>' + m.from + '</i></div>'; }).join('') + '</div>';
  }
  function msgNote(m, i) {
    return '<div class="msg-note" data-n="' + i + '"><div class="h">' + ic('Icon.Message') + '<span>PLC# Messenger</span><em>' + (DE ? 'jetzt' : 'now') + '</em></div><b>' + esc(m.name) + '</b><p>' + esc(m.text) + '</p></div>';
  }
  async function msgArrive(r) {
    await r.wait(900);
    for (var i = 0; i < MSG.length && r.alive; i++) {
      var row = r.q('.msg-var[data-v="' + i + '"]');
      row.querySelector('i').textContent = MSG[i].to;
      row.classList.add('hit');
      await r.wait(450);
      r.q('.msg-note[data-n="' + i + '"]').classList.add('show');
      await r.wait(900);
    }
  }
  S.MessengerSelect = {
    d: { title: 'PLC# Messenger', icon: 'Icon.Message', host: 'Companion', tall: true, status: MSG_STATUS }, dur: 7600,
    body: function () {
      return '<div class="msg msg-sel"><h4>' + (DE ? 'Wann soll PLC# dich benachrichtigen?' : 'When should PLC# notify you?') + '</h4>' + MSG.map(function (m, i) {
        return '<div class="msg-row" data-r="' + i + '"><span class="msg-check">' + ic('Icon.Check') + '</span><div><b>' + esc(m.name) + '</b><code>' + esc(m.expr) + '</code></div></div>';
      }).join('') + '</div>';
    },
    run: async function (r) {
      while (r.alive) {
        r.q('.mw-body').innerHTML = S.MessengerSelect.body();
        await r.wait(700);
        for (var i = 0; i < MSG.length && r.alive; i++) {
          var row = r.q('.msg-row[data-r="' + i + '"]'), box = row.querySelector('.msg-check');
          await r.moveTo(box, box.offsetWidth / 2);
          await r.click();
          row.classList.add('on');
          await r.wait(350);
        }
        await r.wait(2600);
      }
    }
  };
  S.MessengerPc = {
    d: { title: DE ? 'Dein PC – Windows' : 'Your PC – Windows', icon: 'Icon.AppWindow', host: DE ? 'Desktop' : 'Desktop', tall: true, status: MSG_STATUS }, dur: 8800,
    body: function () {
      return '<div class="msg msg-desk">' + msgVars() + '<div class="msg-toasts">' + MSG.map(msgNote).join('') + '</div><div class="msg-taskbar"><i></i><i></i><i></i><i></i><span>14:32</span></div></div>';
    },
    run: async function (r) {
      while (r.alive) { r.q('.mw-body').innerHTML = S.MessengerPc.body(); await msgArrive(r); await r.wait(3000); }
    }
  };
  var HOME_APPS = [['Icon.Clock', '#5a6fa8', DE ? 'Uhr' : 'Clock'], ['Icon.FileText', '#b58a4a', DE ? 'Notizen' : 'Notes'], ['Icon.Eye', '#8a5a8f', DE ? 'Kamera' : 'Camera'], ['Icon.World', '#4a8f86', 'Browser']];
  var HOME_DOCK = [['Icon.Message', '#4b8a5c'], ['Icon.Bell', '#a8605a'], ['Icon.Settings', '#626b7c']];
  S.MessengerPhone = {
    d: { title: DE ? 'Dein Smartphone – PLC# Remote' : 'Your smartphone – PLC# Remote', icon: 'Icon.Devices', host: 'Android', raw: true, phone: true }, dur: 9200,
    body: function () {
      // Derselbe Geräterahmen wie bei den Bildern der App (.mw.phone), ohne Fenster darum
      return '<div class="msg-duo">' + msgVars() + '<div class="mw phone"><i class="ph-key"></i><i class="ph-key vol"></i><div class="mw-body msg-home"><div class="msg-bar"><span>14:32</span>' + ic('Icon.Online') + '</div><div class="msg-clock">14:32<small>' + (DE ? 'Montag, 4. Mai' : 'Monday, May 4') + '</small></div><div class="msg-notes">' + MSG.map(msgNote).join('') + '</div>' +
        '<div class="msg-apps">' + HOME_APPS.map(function (a) { return '<span><i style="--c:' + a[1] + '">' + ic(a[0]) + '</i>' + a[2] + '</span>'; }).join('') + '</div>' +
        '<div class="msg-dock">' + HOME_DOCK.map(function (a) { return '<i style="--c:' + a[1] + '">' + ic(a[0]) + '</i>'; }).join('') + '<i class="plc"><img src="' + BASE + 'assets/logo.svg" alt=""></i></div></div></div></div>';
    },
    run: async function (r) {
      while (r.alive) {
        r.el.innerHTML = S.MessengerPhone.body();
        await r.wait(200);
        await msgArrive(r);
        await r.wait(3200);
      }
    }
  };
  V.Messenger = [{ scene: 'MessengerSelect', en: 'Activate', de: 'Aktivieren' }, { scene: 'MessengerPc', en: 'On the PC', de: 'Am PC' }, { scene: 'MessengerPhone', en: 'Smartphone', de: 'Smartphone' }];
  // PLC# Remote: Bilder der echten App (tools/ProductShots/Render-AppShots.ps1, Lage der Tipps aus dessen Ausgabe) im Handyrahmen.
  // 'drag' = Finger liegt auf und folgt ohne Klick; key = von..bis Bild gehaltene zweite Taste (Leiser-Taste leuchtet am Rahmen)
  var PH = { phone: true };
  var JOG = [0.35, 0.7, 1, 1, 1, 1, 1, 1, 0.4, -0.3, -0.6, -0.6, -0.6, -0.6].map(function (x) { return [50 + 35.5 * x, 74.6, 'drag']; });
  function times(n, v) { var out = []; while (n--) out.push(v); return out; }
  // Ab Bild 18: Beschleunigung am Slider ziehen
  var DYN = [55, 60, 65, 70, 73.8].map(function (x) { return [x, 41.1, 'drag']; });
  // Zweite Ansicht: Sequenz (MobileProductShots.Sequence), beide Tasten gehalten, die laufende Zeile ist markiert
  V.RemoteAxes = [{ shots: true, ms: [1900, 1500].concat(times(14, 300), [1800, 1500], times(5, 200), [2600]), fade: [0.3, 0.3].concat(times(15, 0.12), [0.35], times(5, 0.1), [0.15]), cur: [null, [50, 74.6, 'click', 0.3]].concat(JOG, [null, [50, 41.1, 'click', 0.5]], DYN), key: [2, 16], d: PH, en: 'MotionPilot: Jog', de: 'MotionPilot: Tippen' },
    { shots: true, src: 'RemoteSequence', ms: [1700, 1900, 1500].concat(times(18, 260), [2200]), fade: [0.3, 0.3, 0.3].concat(times(18, 0.1), [0.2]), cur: [[50, 28.4, 'click', 0.5], [50, 53.9, 'click', 0.6], [50, 77.8, 'click', 0.3]].concat(times(18, [50, 77.8, 'drag'])), key: [3, 21], d: PH, en: 'MotionPilot: Sequence', de: 'MotionPilot: Sequenz' }];
  V.RemoteTables = [{ shots: true, ms: [900, 900, 900, 2000, 2600, 2400, 2800, 900, 900, 900, 2600], fade: 0.2, d: PH, en: 'WatchTable', de: 'WatchTable',
    cur: { en: [null, null, null, [85.5, 30.3, 'click', 0.2], [71.5, 58.7, 'click', 0.6], [78.2, 95.3, 'click', 0.5], [71.5, 58.5, 'click', 0.6]], de: [null, null, null, [85.5, 30.3, 'click', 0.2], [71.5, 58.7, 'click', 0.6], [78.2, 95.3, 'click', 0.5], [71.5, 59.3, 'click', 0.6]] } }];
  // 16 bzw. 8 Bilder je Periode (2 s): endlos ohne Sprung
  V.RemoteScope = [{ shots: true, from: 1, to: 16, ms: 125, fade: 0.05, total: 6000, d: PH, en: 'Scope', de: 'Scope' }, { shots: true, join: true, from: 1, to: 2, ms: [500, 650], fade: 0.1, cur: [[21.8, 95.3, 'hover'], [21.8, 95.3, 'click']] },
    { shots: true, join: true, from: 17, to: 24, ms: 250, fade: 0.05, total: 6000 }];
  V.RemoteDashboard = [{ shots: true, ms: [2600].concat(times(9, 420), [2800]), fade: 0.25, cur: [[57, 27.4, 'click', 0.6]], d: PH, en: 'QuickDashboard', de: 'QuickDashboard' },
    // Dashboards als Widgets auf dem Homescreen (MobileProductShots.HomeWidget): Schalter antippen, die Werte laufen
    { shots: true, src: 'RemoteWidget', ms: [2400].concat(times(5, 800), [2600]), fade: 0.3, cur: [[56.7, 41.1, 'click', 0.5]], d: PH, en: 'Widget on the home screen', de: 'Widget auf dem Homescreen' }];
  // Messenger: drei Benachrichtigungen auf dem Homescreen, dann ein Alarm, durch Schieben quittiert
  V.RemoteAlarm = [{ scene: 'MessengerPhone', en: 'Notifications', de: 'Benachrichtigungen' }, { shots: true, from: 1, to: 9, ms: [1500, 3400].concat(times(6, 110), [2200]), fade: [0.3, 0.3].concat(times(6, 0.08), [0.35]), d: PH, en: 'Messenger alarm', de: 'Alarm des Messengers',
    cur: [null, [14.5, 92.4, 'hover', 0.7]].concat([0.15, 0.35, 0.55, 0.75, 0.9, 1].map(function (x) { return [14.5 + 71 * x, 92.4, 'drag']; })) }];
  V.RemoteCode = [{ shots: true, from: 1, to: 6, ms: [2200, 1700, 1700, 1700, 1700, 2600], fade: 0.25, cur: [[9.8, 95.3, 'click', 0.6], null, null, null, null, [33.8, 95.3, 'click', 0.6]], d: PH, en: 'Code', de: 'Code' },
    { shots: true, from: 7, to: 10, ms: 1500, fade: 0.25, total: 7200, d: PH, en: 'Step chain', de: 'Schrittkette' }];
  // TIA Hardware, EtherCAT-Diagnose und Performance-Analyse in der App (Nutzer 2026-12-31), passend zu den Bildern am PC
  V.RemoteHardware = [{ shots: true, ms: [2600, 3400, 2800, 4400], fade: 0.3, cur: [[9.8, 95.3, 'click', 0.5], [33.8, 95.3, 'click', 0.6], [50, 32.8, 'click', 0.5]], d: PH, en: 'TIA Hardware', de: 'TIA Hardware' }];
  V.RemoteEtherCat = [{ shots: true, ms: [2400, 3400, 2400, 2600, 4400], fade: 0.3, cur: [null, [21.8, 95.3, 'click', 0.6], [74, 12.7, 'click', 0.5], [50, 21.5, 'click', 0.5]], d: PH, en: 'EtherCAT Diagnostics', de: 'EtherCAT-Diagnose' }];
  V.RemotePerformance = [{ shots: true, ms: [1000, 1000, 1000, 1000, 1000, 2000, 1000, 1000, 1000, 2400], fade: 0.25, cur: { en: [null, null, null, null, null, [50, 79.2, 'click', 0.5]], de: [null, null, null, null, null, [50, 80.9, 'click', 0.5]] }, d: PH, en: 'Performance Analysis', de: 'Performance-Analyse' }];
  V.RemoteSteps = [Object.assign({}, V.RemoteCode[1], { src: 'RemoteCode' })];
  V.RemoteControl = ['RemoteAxes', 'RemoteTables', 'RemoteScope', 'RemoteDashboard', 'RemoteAlarm', 'RemoteCode', 'RemoteHardware', 'RemoteEtherCat', 'RemotePerformance'].reduce(function (list, id) {
    return list.concat(V[id].map(function (v) { return Object.assign({}, v, { src: v.src || id }); }));
  }, []);
  // ---------- Einhaengen ----------
  var live = new WeakMap();
  // Vergroesserung einer echten Ansicht in voller Aufloesung; Klick, Escape oder Zurueck schliesst
  function zoom(src, phone) {
    var box = document.createElement('div');
    box.className = 'shot-zoom' + (phone ? ' ph' : '');
    box.innerHTML = '<img src="' + esc(src) + '" alt="">';
    function close() { box.remove(); document.removeEventListener('keydown', key); }
    function key(e) { if (e.key === 'Escape') close(); }
    box.addEventListener('click', close);
    document.addEventListener('keydown', key);
    document.body.appendChild(box);
  }

  // Ansichten eines Tools (Nutzer 2026-12-17): echte Bilder (tools/ProductShots, assets/shots.js) und Szenen gemischt.
  // V[Tool] legt Reihenfolge, Chips und Dauer fest: { shots: true, from, to, ms, en, de } = Bilder from..to (1-basiert) unter
  // einem Chip, { scene: 'Id', ms, en, de } = Szene. Ohne Eintrag die Bilder bzw. die Szene des Tools ohne Chips.
  // Weitere Angaben fuer Bilder: src = Bilder eines anderen Ordners, d = Fenstertitel ab hier, join = im Chip davor weiter,
  // cur = Mauszeiger je Bild [x %, y %, 'click'|'hover', Start als Anteil der Dauer] (Lage aus ShotKit.Mark), auch { en, de }.
  // Zeitpunkte des Mauszeigers auf einem Bild (ms ab Bildbeginn): losfahren nach kurzem Blick (p[3] = Anteil, hoechstens 600 ms),
  // klicken direkt nach dem Ankommen, Bildwechsel 350 ms nach dem Klick
  function cursorTiming(ms, p) {
    var move = Math.min(Math.max(120, ms * (p[3] || 0.1)), 600), click = move + CURSOR_MS + 60;
    return { move: move, click: click, end: click + 350 };
  }
  function viewsOf(id) {
    var list = [], chips = [], shotD = null;
    function at(x, k, def) { return Array.isArray(x) ? (x[k] === undefined ? def : x[k]) : (x === undefined ? def : x); }
    (V[id] || [window.PlcShots && window.PlcShots[id] ? { shots: true } : { scene: id }]).forEach(function (v) {
      var cap = v[LANG] || v.en || '';
      if (v.shots) {
        var shots = window.PlcShots && window.PlcShots[v.src || id];
        if (!shots) return;
        var frames = shots[LANG] || shots.en || [];
        var to = Math.min(v.to || frames.length, frames.length), from = (v.from || 1) - 1;
        if (from >= to) return;
        // Fenstertitel gilt fuer die folgenden Bilder (das Bildfenster wird zwischen Chips weiterverwendet)
        shotD = v.d || shotD || (S[id] ? S[id].d : null);
        var cur = v.cur && !Array.isArray(v.cur) ? (v.cur[LANG] || v.cur.en) : v.cur;
        var chip = v.join && chips.length ? chips.length - 1 : chips.push({ cap: cap, start: list.length, ms: 0 }) - 1, ms0 = chips[chip].ms;
        do {
          for (var i = from; i < to; i++) {
            // Kurze Bilder (Blinken, Aufleuchten) behalten ihren Takt, alles andere laeuft mit SPEED
            var ms = at(v.ms, i - from, 4200), p = cur ? cur[i - from] || null : null;
            if (ms >= 1000) ms = Math.round(ms * SPEED);
            // Bild mit Klick endet kurz nach dem Klick (der Klick loest das naechste Bild aus)
            if (p && p[2] === 'click') ms = Math.min(ms, cursorTiming(ms, p).end);
            chips[chip].ms += ms;
            list.push({ img: frames[i], frame: (v.src || id) + i, shots: shots, d: shotD, ms: ms, fade: Math.min(at(v.fade, i - from, 0.9), 0.45), cur: p, chip: chip, key: !!v.key && i + 1 >= v.key[0] && i + 1 <= v.key[1] });
          }
        } while (v.total && chips[chip].ms - ms0 < v.total);
      } else if (S[v.scene]) {
        var dur = Math.round((v.ms || S[v.scene].dur || 12000) * SPEED);
        list.push({ scene: S[v.scene], id: v.scene, ms: dur, chip: chips.push({ cap: cap, start: list.length, ms: dur }) - 1 });
      }
    });
    return { views: list, chips: chips };
  }

  // Fenster mit allen Bildern einer Bildfolge (sanft ueberblendet); Klick vergroessert das sichtbare Bild
  function shotWindow(view, views) {
    var d = view.d || { title: '', icon: 'Icon.Tools' }, shots = view.shots, seen = {}, first = true;
    var imgs = views.filter(function (v) { if (!v.img || v.shots !== shots || seen[v.frame]) return false; seen[v.frame] = true; return true; }).map(function (v) {
      var html = '<img src="' + BASE + v.img + '" alt="" width="' + shots.w + '" height="' + shots.h + '" data-frame="' + v.frame + '"' + (first ? '' : ' loading="lazy"') + '>';
      first = false;
      return html;
    }).join('');
    var body = '<div class="mw-body" style="aspect-ratio:' + shots.w + ' / ' + shots.h + '">' + imgs + '<div class="m-cursor gone"></div></div>';
    if (d.phone) return '<div class="mw shot phone" aria-hidden="true"><i class="ph-key"></i><i class="ph-key vol"></i>' + body + '</div>';
    return '<div class="mw shot' + (d.bare ? ' bare' : '') + '" aria-hidden="true"><div class="mw-title">' + ic(d.icon || 'Icon.Tools') + '<span class="t">' + esc(d.title) + '</span><span class="host">' + esc(d.host || '') + '</span><span class="dots"><i></i><i></i><i></i></span></div>' + body + '</div>';
  }

  // Ansichten auf die Chips in pick beschraenken (Hero: ein Ausschnitt je Tool), Chips neu nummerieren
  function pickChips(views, chips, pick) {
    var map = {}, out = [];
    chips.forEach(function (c, i) { if (pick.indexOf(i) >= 0) { map[i] = out.length; out.push({ cap: c.cap, ms: c.ms, start: -1 }); } });
    views = views.filter(function (v) { return map[v.chip] !== undefined; }).map(function (v, k) {
      var copy = Object.assign({}, v, { chip: map[v.chip] });
      if (out[copy.chip].start < 0) out[copy.chip].start = k;
      return copy;
    });
    return { views: views, chips: out };
  }

  // Breite Buehne (Tool-Seiten, „Wo PLC# laeuft“): Fenster samt Schrift per zoom mitwachsen lassen, gestaltet fuer 720 px
  // (Nutzer 2026-12-17: „Flaechen fuer Animationen fuer Desktop groesser … Texte koennen schwer gelesen werden“)
  var MW_WIDTH = 720, MW_MAX = 1.6;
  function fit(el) {
    var k = Math.max(1, Math.min(MW_MAX, el.clientWidth / MW_WIDTH));
    el.style.setProperty('--mz', k.toFixed(3));
  }
  var fitter = window.ResizeObserver ? new ResizeObserver(function (list) { list.forEach(function (e) { fit(e.target); }); }) : null;

  // opt.chips = nur diese Chips (0-basiert); liefert die Dauer eines Durchlaufs in ms
  function mount(el, id, opt) {
    var old = live.get(el); if (old) old.stop();
    var set = viewsOf(id), views = set.views, chips = set.chips, hero = !!el.closest('.hero');
    // Hero: ohne Chips (dort wechseln die Tools), sonst nur der erste Chip bzw. die gewaehlten
    var pick = opt && opt.chips ? opt.chips : hero ? [0] : null;
    if (pick && views.length) { set = pickChips(views, chips, pick); views = set.views; chips = set.chips; }
    if (!views.length) { el.innerHTML = ''; return 0; }
    var showChips = chips.length > 1 && !hero && !el.hasAttribute('data-plain'), first = views[0].d || (views[0].scene && views[0].scene.d), phone = !!(first && first.phone);
    el.classList.toggle('phone-stage', phone);
    el.innerHTML = '<div class="mv-stage"></div>' + (showChips ? '<div class="mv-chips">' + chips.map(function (c, i) { return '<button type="button" data-c="' + i + '"><span>' + esc(c.cap || String(i + 1)) + '</span><i></i></button>'; }).join('') + '</div>' : '');
    var stage = el.querySelector('.mv-stage');
    // Handy: feste Breite aus dem Stylesheet, waechst nicht mit der Buehne
    if (phone) el.style.removeProperty('--mz');
    else { fit(el); if (fitter && !hero) fitter.observe(el); }
    var ctl = { alive: true, visible: true, paused: false, index: -1, chip: -1, timer: null, runner: null, cur: [] };
    // Mauszeiger ueber einem Bild: faehrt zum Ziel des naechsten Schritts und klickt kurz vor dem Wechsel
    function shotCursor(view) {
      ctl.cur.forEach(clearTimeout); ctl.cur = [];
      var c = stage.querySelector('.mw.shot .m-cursor'), p = view.cur;
      if (!c) return;
      if (!p) { c.classList.add('gone'); return; }
      c.classList.toggle('drag', p[2] === 'drag');
      if (p[2] === 'drag') { c.classList.remove('gone', 'click'); c.style.left = p[0] + '%'; c.style.top = p[1] + '%'; return; }
      if (c.classList.contains('gone')) { c.style.transition = 'none'; c.style.left = Math.min(p[0] + 14, 92) + '%'; c.style.top = Math.min(p[1] + 18, 90) + '%'; void c.offsetWidth; c.style.transition = ''; }
      c.classList.remove('gone', 'click');
      var t = cursorTiming(view.ms, p);
      ctl.cur.push(setTimeout(function () { c.style.left = p[0] + '%'; c.style.top = p[1] + '%'; }, t.move));
      if (p[2] === 'click') ctl.cur.push(setTimeout(function () { c.classList.remove('click'); void c.offsetWidth; c.classList.add('click'); }, Math.min(t.click, view.ms - 300)));
    }
    // Naechste Ansicht; angehalten (Chip geklickt) nur innerhalb des Chips
    function nextIndex() {
      if (!ctl.paused) return ctl.index + 1;
      var c = views[ctl.index].chip, j = ctl.index + 1;
      return j < views.length && views[j].chip === c ? j : chips[c].start;
    }
    ctl.stop = function () { ctl.alive = false; clearTimeout(ctl.timer); ctl.cur.forEach(clearTimeout); if (ctl.runner) ctl.runner.alive = false; };
    live.set(el, ctl);
    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (entries) { ctl.visible = entries[0].isIntersecting; el.classList.toggle('idle', !ctl.visible); if (ctl.runner) ctl.runner.visible = ctl.visible; if (!ctl.alive) io.disconnect(); });
      io.observe(el);
    }
    function schedule(ms) {
      clearTimeout(ctl.timer);
      var next = nextIndex() % views.length;
      if (next === ctl.index) return;
      var left = ms;
      (function tick() {
        var step = Math.min(250, Math.max(left, 20));
        ctl.timer = setTimeout(function () {
          if (!ctl.alive) return;
          if (!ctl.visible || document.hidden) { tick(); return; }
          left -= step;
          if (left > 0) { tick(); return; }
          show(nextIndex());
        }, step);
      })();
    }
    function show(i) {
      if (!ctl.alive) return;
      i = (i + views.length) % views.length;
      var view = views[i], prev = views[ctl.index], pending = false;
      ctl.index = i;
      clearTimeout(ctl.timer);
      // Hoehe nicht springen lassen (Bilder und Szenen sind verschieden hoch)
      if (stage.offsetHeight) stage.style.minHeight = Math.max(stage.offsetHeight, parseFloat(stage.style.minHeight) || 0) + 'px';
      if (view.img) {
        if (!(prev && prev.img && prev.shots === view.shots && stage.querySelector('.mw.shot'))) {
          if (ctl.runner) { ctl.runner.alive = false; ctl.runner = null; }
          stage.innerHTML = shotWindow(view, views);
        }
        var box = stage.querySelector('.mw.shot'), d = view.d || {};
        // Ueberblenddauer je Bild (Blinken und Aufleuchten schnell, sonst sanft); Titel je Abschnitt (z. B. Desktop mit Widgets)
        box.style.setProperty('--fade', (view.fade || 0.9) + 's');
        box.classList.toggle('keyed', !!view.key);
        if (!d.phone) {
          box.querySelector('.mw-title .t').textContent = d.title || '';
          box.querySelector('.mw-title .host').textContent = d.host || '';
        }
        // Noch nicht geladenes Bild (langsames Netz, Handy): das vorige stehen lassen und erst nach dem Laden wechseln
        var target = box.querySelector('.mw-body img[data-frame="' + view.frame + '"]');
        var reveal = function () {
          if (!ctl.alive || ctl.index !== i || !box.isConnected) return;
          box.querySelectorAll('.mw-body img').forEach(function (img) { img.classList.toggle('on', img === target); });
          shotCursor(view);
          if (pending) schedule(view.ms);
        };
        if (target.complete) reveal();
        else {
          pending = true;
          target.loading = 'eager';
          target.addEventListener('load', reveal, { once: true });
          target.addEventListener('error', reveal, { once: true });
        }
      } else {
        if (ctl.runner) ctl.runner.alive = false;
        ctl.cur.forEach(clearTimeout); ctl.cur = [];
        var html = view.scene.body ? view.scene.body() : '';
        stage.innerHTML = view.scene.d.raw ? html : win(view.scene.d, html);
        var runner = new Runner(stage);
        runner.visible = ctl.visible;
        ctl.runner = runner;
        Promise.resolve().then(function () { return view.scene.run(runner); }).catch(function (e) { if (window.console) console.warn('PlcMock', view.id, e); });
      }
      // Chip: Laufbalken ueber alle Ansichten des Chips, neu bei jedem Chip-Wechsel
      if (view.chip !== ctl.chip) {
        ctl.chip = view.chip;
        el.querySelectorAll('.mv-chips button').forEach(function (b, j) {
          b.classList.toggle('on', j === view.chip);
          b.style.setProperty('--dur', chips[j].ms + 'ms');
          b.classList.remove('run'); void b.offsetWidth;
          if (j === view.chip && !ctl.paused) b.classList.add('run');
        });
      }
      if (!pending) schedule(view.ms);
    }
    el.querySelectorAll('.mv-chips button').forEach(function (b) {
      b.addEventListener('click', function (e) {
        e.stopPropagation();
        ctl.paused = true; ctl.chip = -1;
        el.classList.add('paused');
        show(chips[+b.getAttribute('data-c')].start);
      });
    });
    if (!el.hasAttribute('data-zoom')) {
      el.setAttribute('data-zoom', '');
      el.addEventListener('click', function () { var on = el.querySelector('.mw.shot img.on'); if (on) zoom(on.src, !!on.closest('.phone')); });
    }
    show(0);
    return views.reduce(function (sum, v) { return sum + v.ms; }, 0);
  }
  // Nach Groessenaenderung die festgehaltene Hoehe neu bestimmen
  var resizeTimer = null;
  window.addEventListener('resize', function () {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(function () { Array.prototype.forEach.call(document.querySelectorAll('.mv-stage'), function (s) { s.style.minHeight = ''; }); }, 200);
  });
  window.PlcMock = { mount: mount, ids: Object.keys(S) };
  Array.prototype.forEach.call(document.querySelectorAll('.mock-stage[data-mock]:not([data-manual])'), function (el) { mount(el, el.getAttribute('data-mock')); });
})();
