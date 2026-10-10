(function () {
  if (window.LiveMarks) return;

  var SEED = 7;
  var FILL = { gold: '#f5c542', red: '#e2574c', wood: '#b98a58' };
  var DOODLES = {
    flag: function (d) { return [d.line(14, 6, 14, 50), d.path('M14 8 L46 15 L14 25 Z', { fill: FILL.gold, fillStyle: 'hachure', hachureGap: 3 })]; },
    crown: function (d) { return [d.path('M8 40 L11 16 L21 28 L28 9 L35 28 L45 16 L48 40 Z', { fill: FILL.gold, fillStyle: 'hachure', hachureGap: 4 }), d.line(8, 46, 48, 46)]; },
    heart: function (d) { return [d.path('M28 46 C 8 32, 5 16, 17 12 C 23 10, 28 15, 28 19 C 28 15, 33 10, 39 12 C 51 16, 48 32, 28 46 Z', { fill: FILL.red, fillStyle: 'hachure', hachureGap: 3.5 })]; },
    book: function (d) { return [d.path('M28 16 C 20 10, 10 10, 5 12 L5 42 C 10 40, 20 40, 28 46 C 36 40, 46 40, 51 42 L51 12 C 46 10, 36 10, 28 16 Z'), d.line(28, 16, 28, 46), d.line(10, 20, 22, 21), d.line(34, 21, 46, 20)]; },
    rings: function (d) { return [d.circle(21, 30, 24), d.circle(35, 30, 24, { stroke: FILL.gold })]; },
    cross: function (d) { return [d.path('M24 6 L32 6 L32 18 L44 18 L44 26 L32 26 L32 50 L24 50 L24 26 L12 26 L12 18 L24 18 Z', { fill: FILL.wood, fillStyle: 'hachure', hachureGap: 3 })]; },
    star: function (d) { return [d.path('M28 6 L34 22 L50 22 L37 32 L42 48 L28 38 L14 48 L19 32 L6 22 L22 22 Z', { fill: FILL.gold, fillStyle: 'hachure', hachureGap: 3 })]; },
    coin: function (d) { return [d.circle(28, 28, 40, { fill: FILL.gold, fillStyle: 'hachure', hachureGap: 4 }), d.path('M28 16 L28 40 M22 21 C 26 17, 34 18, 33 23 C 32 28, 22 28, 22 33 C 22 38, 31 39, 34 35')]; },
    bulb: function (d) { return [d.path('M28 8 C 16 8, 12 22, 20 30 L 21 38 L 35 38 L 36 30 C 44 22, 40 8, 28 8 Z', { fill: FILL.gold, fillStyle: 'hachure', hachureGap: 3.5 }), d.line(22, 43, 34, 43), d.line(24, 48, 32, 48)]; },
    clock: function (d) { return [d.circle(28, 29, 42, { fill: FILL.gold, fillStyle: 'hachure', hachureGap: 5 }), d.line(28, 29, 28, 15), d.line(28, 29, 38, 34)]; },
    car: function (d) { return [d.path('M6 36 L8 26 L16 24 L22 14 L38 14 L44 24 L50 26 L50 36 Z', { fill: FILL.red, fillStyle: 'hachure', hachureGap: 4 }), d.line(24, 16, 24, 24), d.circle(16, 38, 10), d.circle(40, 38, 10)]; },
    tent: function (d) { return [d.path('M4 46 L28 10 L52 46 Z', { fill: FILL.gold, fillStyle: 'hachure', hachureGap: 4 }), d.path('M28 10 L22 46 M28 10 L34 46'), d.line(2, 47, 54, 47)]; },
    football: function (d) { return [d.path('M8 40 C 10 20, 30 8, 48 14 C 46 34, 26 48, 8 40 Z', { fill: FILL.wood, fillStyle: 'hachure', hachureGap: 4 }), d.line(20, 36, 36, 18), d.line(24, 28, 28, 32), d.line(28, 24, 32, 28)]; },
    arrow: function (d) { return [d.path('M6 40 C 16 34, 28 30, 44 22', { strokeWidth: 2.2 }), d.path('M34 18 L46 21 L40 32', { stroke: FILL.red, strokeWidth: 2.2 })]; }
  };
  function sketch(svg, kind, width, n, small) {
    if (!window.rough || !DOODLES[kind]) return;
    var rc = rough.svg(svg);
    var pen = { stroke: 'currentColor', strokeWidth: width, roughness: 1.3, seed: SEED + n };
    function o(x) {
      var r = {}, k; for (k in pen) r[k] = pen[k]; for (k in (x || {})) r[k] = x[k];
      if (small && r.hachureGap) r.hachureGap = Math.max(r.hachureGap, 6);
      return r;
    }
    var d = {
      line: function (a, b, c, e, x) { return rc.line(a, b, c, e, o(x)); },
      path: function (p, x) { return rc.path(p, o(x)); },
      circle: function (x, y, r, z) { return rc.circle(x, y, r, o(z)); }
    };
    DOODLES[kind](d).forEach(function (node) { svg.appendChild(node); });
  }

  var TYPES = {
    'mk-h': { type: 'highlight', padding: [0, 2], strokeWidth: 1, iterations: 2, multiline: true, ms: 900 },
    'mk-u': { type: 'underline', padding: 2, strokeWidth: 1.8, iterations: 1, multiline: true, ms: 700 },
    'mk-c': { type: 'circle', padding: [4, 6], strokeWidth: 1.6, iterations: 1, ms: 900 },
    'mk-b': { type: 'box', padding: [2, 4], strokeWidth: 1.6, iterations: 1, multiline: true, ms: 800 },
    'ttl': { type: 'underline', padding: 1, strokeWidth: 2, iterations: 1, multiline: true, ms: 700, cls: 'rn-t' }
  };
  var DRAW = 900, UNDRAW = 330;
  var made = [];
  function annotate(el, opts) {
    if (!window.RoughNotation) return null;
    for (var k in TYPES) {
      if (!el.classList.contains(k)) continue;
      var t = TYPES[k];
      var pad = t.type !== 'circle' ? t.padding : opts && opts.big ? (el.closest(opts.big) ? [2, 8] : t.padding)
        : el.closest('.big') ? [2, 8] : el.closest('.quote') ? [2, 6] : t.padding;
      var line = opts && opts.line && el.parentNode.closest(opts.line);
      if (line && getComputedStyle(line).position === 'static') { line.style.position = 'relative'; line.style.isolation = 'isolate'; }
      if (t.type === 'circle' && el.classList.contains('pr')) pad = [pad[0], pad[1] - 2, pad[0], pad[1]];
      var a = RoughNotation.annotate(el, { type: t.type, padding: pad, strokeWidth: t.strokeWidth, iterations: t.iterations,
        multiline: !!t.multiline, animate: false, animationDuration: 0 });
      made.push(a);
      if (a._svg) {
        a._svg.setAttribute('aria-hidden', 'true');
        a._svg.setAttribute('focusable', 'false');
        a._svg.classList.add(t.cls || k.replace('mk-', 'rn-'));
        ['g', 'b', 'p'].forEach(function (c) { if (el.classList.contains(c)) a._svg.classList.add(c); });
      }
      return { a: a, ms: t.ms, k: k };
    }
    return null;
  }
  function paths(svg) { return svg ? [].slice.call(svg.querySelectorAll('path')) : []; }
  function pen(p, on, ms, delay) {
    var len = p.getTotalLength ? p.getTotalLength() : 0;
    if (!len) return;
    var at = parseFloat(getComputedStyle(p).strokeDashoffset);
    p.style.animation = 'none';
    p.style.transition = 'none';
    p.style.strokeDasharray = len + ' ' + len;
    p.style.strokeDashoffset = String(isFinite(at) ? Math.min(len, Math.max(-len, at)) : on ? len : 0);
    if (ms) {
      p.getBoundingClientRect();
      p.style.transition = 'stroke-dashoffset ' + ms + 'ms ' + (on ? 'ease-out ' : 'ease-in ') + (delay || 0) + 'ms';
    }
    p.style.strokeDashoffset = on ? '0' : String(isFinite(at) && at < 0 ? -len : len);
  }
  function sketchTo(svg, on, animate, delay) {
    var ps = paths(svg), lens = ps.map(function (p) { return p.getTotalLength ? p.getTotalLength() : 0; });
    var total = lens.reduce(function (a, b) { return a + b; }, 0), at = delay || 0;
    ps.forEach(function (p, i) {
      if (!animate) return pen(p, on, 0);
      if (!on) return pen(p, false, UNDRAW);
      var ms = total ? Math.max(40, Math.round(DRAW * lens[i] / total)) : 0;
      pen(p, true, ms, at);
      at += ms;
    });
  }

  function show(a, ms, delay) {
    clearTimeout(a._gone);
    a.hide();
    a.animate = ms > 0;
    a.animationDuration = ms > 0 ? ms : 0;
    a._animationDelay = ms > 0 ? (delay || 0) : 0;
    a.show();
  }
  function pace(a) {
    var rows = [];
    paths(a._svg).forEach(function (p) {
      var m = /([\d.]+)ms ease-out ([\d.]+)ms/.exec(p.style.animation || '');
      if (!m) return;
      var o = { p: p, dur: +m[1], at: +m[2], back: false, len: 0, y: 0 };
      try {
        o.len = p.getTotalLength();
        var s = p.getPointAtLength(0), e = p.getPointAtLength(o.len);
        o.back = s.x > e.x; o.y = (s.y + e.y) / 2;
      } catch (x) {}
      var row = rows.filter(function (r) { return Math.abs(r.y - o.y) < 6; })[0];
      if (!row) rows.push(row = { y: o.y, ps: [], from: Infinity, to: 0 });
      row.ps.push(o); row.from = Math.min(row.from, o.at); row.to = Math.max(row.to, o.at + o.dur);
    });
    rows.forEach(function (row) {
      row.ps.forEach(function (o) {
        if (o.back && o.len) o.p.style.strokeDashoffset = String(-o.len);
        o.p.style.animation = 'rough-notation-dash ' + Math.round(row.to - row.from) + 'ms linear ' + Math.round(row.from) + 'ms forwards';
      });
    });
  }
  function undraw(a, el, off) {
    if (!a) return;
    var r = (el || a._e).getBoundingClientRect();
    clearTimeout(a._gone);
    if (!(r.bottom > 0 && r.top < window.innerHeight)) { a.hide(); return; }
    paths(a._svg).forEach(function (p) { pen(p, false, UNDRAW); });
    a._gone = setTimeout(function () { if (!off || off()) a.hide(); }, UNDRAW + 40);
  }

  window.LiveMarks = { TYPES: TYPES, DRAW: DRAW, UNDRAW: UNDRAW, made: made, annotate: annotate, show: show, undraw: undraw,
    pace: pace, paths: paths, pen: pen, sketch: sketch, sketchTo: sketchTo, DOODLES: DOODLES };
})();
(function () {
  var root = document.documentElement;

  var btn = document.getElementById('theme');
  var mq = window.matchMedia ? matchMedia('(prefers-color-scheme: dark)') : null;

  function defaultTheme() {
    var h = new Date().getHours();
    return (h >= 20 || h < 7) ? 'dark' : 'light';
  }

  function getTheme() {
    var saved = null;
    try { saved = localStorage.getItem('eb-theme'); } catch (e) {}
    if (saved === 'light' || saved === 'dark') return saved;
    return defaultTheme();
  }

  function current() {
    return root.getAttribute('data-theme') || getTheme();
  }

  function label() {
    var t = current();
    if (btn) btn.setAttribute('aria-label', t === 'dark' ? 'Switch to light theme' : 'Switch to dark theme');
    var isSec = root.getAttribute('data-look') === 'security';
    var darkC = isSec ? '#0d1620' : '#0a1322';
    var lightC = isSec ? '#f3f6f8' : '#f4efe4';
    document.querySelectorAll('meta[name="theme-color"]').forEach(function (m) {
      m.setAttribute('content', t === 'dark' ? darkC : lightC);
    });
  }

  function applyTheme(t) {
    root.setAttribute('data-theme', t);
    label();
  }

  if (btn) btn.addEventListener('click', function () {
    var next = current() === 'dark' ? 'light' : 'dark';
    try { localStorage.setItem('eb-theme', next); } catch (e) {}
    applyTheme(next);
  });

  window.addEventListener('storage', function (e) {
    if (e.key === 'eb-theme' && (e.newValue === 'light' || e.newValue === 'dark')) {
      applyTheme(e.newValue);
    }
  });

  function syncTheme() {
    var target = getTheme();
    if (target !== current()) {
      applyTheme(target);
    }
  }

  window.addEventListener('pageshow', syncTheme);
  document.addEventListener('visibilitychange', function () {
    if (document.visibilityState === 'visible') syncTheme();
  });

  if (mq && mq.addEventListener) mq.addEventListener('change', label);
  applyTheme(current());

  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var still = reduce || root.classList.contains('pdf');


  var LM = window.LiveMarks, sketch = LM.sketch, DRAW = LM.DRAW, UNDRAW = LM.UNDRAW, made = LM.made, annotate = LM.annotate,
    paths = LM.paths, pen = LM.pen, sketchTo = LM.sketchTo;

  function view() {
    var top = 0, bottom = window.innerHeight, i, r;
    var bars = document.querySelectorAll('.walkbar, .kvbar');
    for (i = 0; i < bars.length; i++) { r = bars[i].getBoundingClientRect(); if (r.height && r.top < bottom) bottom = r.top; }
    var kv = document.getElementById('kv');
    if (kv && !kv.hidden) {
      r = kv.getBoundingClientRect();
      if (r.height && r.bottom > 0 && r.top < window.innerHeight) {
        if (r.top + r.height / 2 < window.innerHeight / 2) top = Math.max(top, r.bottom); else bottom = Math.min(bottom, r.top);
      }
    }
    return { top: top, bottom: Math.max(bottom, top + 1) };
  }

  var units = [], inked = false, asked = 0;
  var readAt = function () { return null; };
  function inkOn(u, animate, delay) {
    u.on = true;
    clearTimeout(u.timer);
    var d = delay || 0;
    u.marks.forEach(function (m) {
      if (!m.a) { var r = annotate(m.el); if (!r) return; m.a = r.a; m.ms = r.ms; }
      m.a.hide();
      m.a.animate = !!animate;
      m.a.animationDuration = animate ? m.ms : 0;
      m.a._animationDelay = animate ? d : 0;
      m.a.show();
      if (animate) d += Math.round(m.ms * 0.8);
    });
    u.sk.forEach(function (svg) { sketchTo(svg, true, animate, d); if (animate) d += 400; });
  }
  function inkOff(u, animate) {
    u.on = false;
    clearTimeout(u.timer);
    if (!animate) {
      u.marks.forEach(function (m) { if (m.a) m.a.hide(); });
      u.sk.forEach(function (svg) { sketchTo(svg, false, false); });
      return;
    }
    u.marks.forEach(function (m) { if (m.a) paths(m.a._svg).forEach(function (p) { pen(p, false, UNDRAW); }); });
    u.sk.forEach(function (svg) { sketchTo(svg, false, true); });
    u.timer = setTimeout(function () { if (!u.on) u.marks.forEach(function (m) { if (m.a) m.a.hide(); }); }, UNDRAW + 40);
  }
  function ink() { if (inked && !asked) asked = requestAnimationFrame(inkNow); }
  function inkNow() {
    asked = 0;
    var v = view(), h = v.bottom - v.top, d = 0, reach = readAt();
    units.forEach(function (u) {
      var r = u.el.getBoundingClientRect();
      if (!r.height && !r.width) return;
      var want = r.top < v.top + h * (u.on ? 0.95 : 0.88) && (!reach || reach(u.seg));
      if (want === u.on) return;
      var seen = r.bottom > 0 && r.top < window.innerHeight;
      if (want) { inkOn(u, seen, d); if (seen) d += 140; } else inkOff(u, seen);
    });
  }
  function marks() {
    if (window.RoughNotation) root.classList.add('rough-on');
    if (still) {
      if (window.RoughNotation) document.querySelectorAll('[data-marks] .mk, [data-marks] .ttl').forEach(function (el) { var r = annotate(el); if (r) r.a.show(); });
      return;
    }
    function unit(el, seg, ms, sk) {
      var u = { el: el, seg: seg, marks: ms.map(function (m) { return { el: m, a: null, ms: 0 }; }), sk: sk, on: false, timer: 0 };
      units.push(u);
      return u;
    }
    var rn = !!window.RoughNotation, bySeg = [];
    document.querySelectorAll('[data-seg]').forEach(function (el) {
      bySeg.push(unit(el, +el.getAttribute('data-seg'), rn ? [].slice.call(el.querySelectorAll('.mk, .ttl')) : [], [].slice.call(el.querySelectorAll('svg.mini'))));
    });
    document.querySelectorAll('[data-marks]').forEach(function (b) {
      var ms = rn ? [].filter.call(b.querySelectorAll('.mk, .ttl'), function (m) { return !m.closest('[data-seg]'); }) : [];
      var sk = [].filter.call(b.querySelectorAll('svg.mini'), function (s) { return !s.closest('[data-seg]'); });
      if (ms.length || sk.length) unit(b, -1, ms, sk);
    });
    document.querySelectorAll('svg.doodle').forEach(function (svg) {
      var first = svg.parentNode.querySelector('[data-seg]'), u = first && bySeg.filter(function (x) { return x.el === first; })[0];
      if (u) u.sk.push(svg); else unit(svg, -1, [], [svg]);
    });
    units = units.filter(function (u) { return u.marks.length || u.sk.length; });
    inked = true;
    ink();
    window.addEventListener('scroll', ink, { passive: true });
    window.addEventListener('resize', ink);
    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function () { ink(); }, { rootMargin: '0px 0px -12% 0px', threshold: [0, 0.5, 1] });
      units.forEach(function (u) { io.observe(u.el); });
    }
    var until = 0, looping = false;
    function follow() { ink(); if (Date.now() < until) requestAnimationFrame(follow); else looping = false; }
    function moving(ms) { until = Math.max(until, Date.now() + ms); if (!looping) { looping = true; requestAnimationFrame(follow); } }
    window.addEventListener('scroll', function () { moving(600); }, { passive: true });
    window.addEventListener('touchmove', function () { moving(600); }, { passive: true });
    window.addEventListener('touchend', function () { moving(2500); }, { passive: true });
  }
  document.querySelectorAll('svg[data-doodle]').forEach(function (svg, i) { sketch(svg, svg.getAttribute('data-doodle'), 1.6, i); if (!still) sketchTo(svg, false, false); });
  document.querySelectorAll('svg[data-mini]').forEach(function (svg, i) { sketch(svg, svg.getAttribute('data-mini'), 1.4, 40 + i, true); if (!still) sketchTo(svg, false, false); });

  var fonts = document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve();
  fonts.then(function () { requestAnimationFrame(marks); }, marks);

  var list = document.querySelector('.chk[data-key]');
  if (list) {
    var key = 'eb-notes-' + list.getAttribute('data-key');
    var saved = [];
    try { saved = JSON.parse(localStorage.getItem(key) || '[]'); } catch (e) {}
    list.querySelectorAll('input[type=checkbox]').forEach(function (cb, i) {
      cb.checked = saved.indexOf(i) >= 0;
      cb.addEventListener('change', function () {
        var on = [];
        list.querySelectorAll('input[type=checkbox]').forEach(function (c, j) { if (c.checked) on.push(j); });
        try { localStorage.setItem(key, JSON.stringify(on)); } catch (e) {}
      });
    });
  }

  var toast = document.createElement('div');
  toast.className = 'toast'; toast.setAttribute('role', 'status'); toast.setAttribute('aria-live', 'polite');
  document.body.appendChild(toast);
  function say(t) { toast.textContent = t; toast.classList.add('show'); setTimeout(function () { toast.classList.remove('show'); }, 1600); }
  var share = document.getElementById('share');
  if (share) {
    share.hidden = false;
    share.addEventListener('click', function () {
      var link = document.querySelector('link[rel=canonical]');
      var url = link ? link.href : location.href;
      var title = share.getAttribute('data-title') || document.title;
      if (navigator.share) { navigator.share({ title: title, url: url }).catch(function () {}); return; }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(url).then(function () { say('Link copied'); }, function () { window.prompt('Copy this link', url); });
      } else { window.prompt('Copy this link', url); }
    });
  }

  var audio = document.getElementById('walk'), lb = document.getElementById('listen');
  var times = document.getElementById('ra-times');

  var gs = audio && times && window.GoScreenless && window.GoScreenless.player && window.webkit
    && window.webkit.messageHandlers && window.webkit.messageHandlers.gsMedia;
  var app = null, heard = [];
  function tell(m) { try { gs.postMessage(m); } catch (e) {} }
  function appTime() {
    return app.playing && !app.waiting ? app.t + Math.min(1, (Date.now() - app.at) / 1000) * app.rate : app.t;
  }
  if (gs) {
    window.addEventListener('gs-media', function (e) {
      var d = e.detail;
      if (!d || typeof d.t !== 'number' || !isFinite(d.t)) return;
      var was = app;
      app = { t: Math.max(0, d.t), playing: !!d.playing && !d.ended, rate: d.rate > 0 ? +d.rate : 1, ended: !!d.ended,
        waiting: !!d.waiting, at: Date.now() };
      heard.forEach(function (f) { f(was); });
    });
    window.addEventListener('click', function (e) {
      var b = app && e.target && e.target.closest && e.target.closest('#listen, [data-walk-toggle]');
      if (!b) return;
      e.preventDefault(); e.stopPropagation();
      tell(app.playing ? { pause: true } : { play: true });
    }, true);
    audio.addEventListener('play', function () { if (app) { audio.pause(); tell({ play: true }); } });
    tell({ ask: true });
  }

  if (audio && lb) {
    var txt = lb.querySelector('.lt');
    function paint() {
      var on = app ? app.playing : !audio.paused;
      lb.classList.toggle('on', on);
      if (txt) txt.textContent = on ? 'Pause' : 'Listen';
    }
    ['play', 'pause', 'ended'].forEach(function (ev) { audio.addEventListener(ev, paint); });
    heard.push(paint);
    paint();
  }


  var kvc = document.getElementById('kv-cfg');
  var KV = kvc && !root.classList.contains('pdf') ? JSON.parse(kvc.textContent) : null;
  if ((audio && times) || KV) (function (T) {
    var blocks = [], calm = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)');
    document.querySelectorAll('[data-seg]').forEach(function (el) { var i = +el.getAttribute('data-seg'); (blocks[i] = blocks[i] || []).push(el); });
    var n = blocks.length;
    var live = false, done = false, cur = -1, pending = null, left = null;
    var glide = 0, byHand = false, touching = false, quiet = 0;
    var sought = 0;
    var early = true;
    root.classList.add('ra-taps');
    function syncBar() {
      var b = document.querySelector('.walkbar');
      if (b) {
        if (live) {
          b.hidden = false;
          b.classList.remove('hidden');
        } else {
          b.hidden = true;
        }
      }
    }
    if (audio && !audio.hasAttribute('data-walk-bar')) {
      audio.setAttribute('data-walk-bar', 'onplay');
    }
    syncBar();
    var barObs = window.MutationObserver ? new MutationObserver(function () {
      syncBar();
    }) : null;
    if (barObs) barObs.observe(document.body || document.documentElement, { childList: true, subtree: true });
    document.addEventListener('DOMContentLoaded', syncBar);
    var posKey = 'ra-pos:' + location.pathname;
    var isReload = false;
    try {
      var nav = window.performance && performance.getEntriesByType && performance.getEntriesByType('navigation')[0];
      if (nav && nav.type === 'reload') isReload = true;
      if (isReload) {
        sessionStorage.removeItem(posKey);
      }
    } catch (e) {}

    function savePos() {
      try {
        if (live && cur >= 0) {
          sessionStorage.setItem(posKey, JSON.stringify({ t: Math.round(now() * 10) / 10, i: cur, open: true }));
        }
      } catch (e) {}
    }

    var R = T && audio ? {
      now: function () { return app ? appTime() : audio.currentTime; },
      paused: function () { return app ? !app.playing : audio.paused; },
      begin: function (i) { return (T && T[i]) ? T[i][0] : 0; },
      target: function (i) { return (T && T[i]) ? T[i][0] : 0; },
      which: function (t) {
        var lo = 0, hi = T.length - 1, r = 0;
        while (lo <= hi) { var m = (lo + hi) >> 1; if (R.begin(m) <= t) { r = m; lo = m + 1; } else hi = m - 1; }
        return r;
      },
      reached: function (i, t) { return R.begin(i) <= t + 0.05; },
      seek: function (t) {
        if (app) {
          pending = t; sought = Date.now(); app.t = t; app.at = sought; app.ended = false; tell({ seek: t });
          setTimeout(function () {
            if (pending !== null && Date.now() - sought >= 2500) { pending = null; tell({ ask: true }); }
          }, 2600);
          return;
        }
        if (audio.readyState >= 1) { pending = null; audio.currentTime = t; } else pending = t;
      },
      play: function () {
        if (app) { if (!app.playing) tell({ play: true }); return; }
        var b = document.querySelector('.walkbar [data-a=play]') || lb;
        if (b && audio.paused) b.click();
        else if (audio && audio.paused) audio.play().catch(function () {});
      },
      pause: function () { if (app) { if (app.playing) tell({ pause: true }); } else if (!audio.paused) audio.pause(); }
    } : null;
    var WD = [], wOn = null, wRun = false, wcfg = document.getElementById('ra-words');
    if (R && wcfg) (function (raw) {
      var unit = raw && raw.u === 'c' ? 100 : 10;
      var step = function (s) { return String(s || '').split('y').reduce(function (a, x) { return a + (+x || 0); }, 0); };
      var per = raw && raw.w ? raw.w.map(function (ws, i) {
        var st = String((raw.d || [])[i] || '').split('x'), b0 = (T[i] || [0, 0])[0], b1 = (T[i] || [0, 0])[1], acc = 0, out = [];
        ws.forEach(function (w, k) { acc += step(st[k]); out.push([b0 + acc / unit, 0, w]); });
        out.forEach(function (x, k) { x[1] = k + 1 < out.length ? out[k + 1][0] : Math.max(x[0], b1); });
        return out;
      }) : raw;
      var norm = function (x) { return String(x).toLowerCase().replace(/[’']/g, '').replace(/[^a-z0-9]+/g, ''); };
      blocks.forEach(function (els, i) {
        var timed = per[i] || [], spans = [];
        if (!timed.length || !els) return;
        els.forEach(function (el) {
          var tw = document.createTreeWalker(el, NodeFilter.SHOW_TEXT, { acceptNode: function (t) {
            return t.parentNode.closest('.ts, .vh, svg, script, style, button') ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT; } });
          var nodes = [];
          while (tw.nextNode()) nodes.push(tw.currentNode);
          nodes.forEach(function (t) {
            var parts = t.textContent.split(/(\s+)/);
            if (!parts.some(norm)) return;
            var f = document.createDocumentFragment();
            parts.forEach(function (x) {
              if (!x) return;
              if (!norm(x)) { f.appendChild(document.createTextNode(x)); return; }
              var w = document.createElement('span'); w.className = 'w'; w.textContent = x; f.appendChild(w); spans.push(w);
            });
            t.parentNode.replaceChild(f, t);
          });
        });
        var k = 0, used = {}, left = [];
        var same = function (a, b) { return a === b || (Math.min(a.length, b.length) >= 3 && (a.indexOf(b) === 0 || b.indexOf(a) === 0)); };
        spans.forEach(function (w) {
          var n = norm(w.textContent);
          for (var j = k; j < Math.min(timed.length, k + 6); j++) {
            if (!used[j] && norm(timed[j][2]) === n) { WD.push({ el: w, a: +timed[j][0], b: +timed[j][1] }); used[j] = 1; k = j + 1; return; }
          }
          left.push(w);
        });
        left.forEach(function (w) {
          var n = norm(w.textContent);
          for (var j = 0; j < timed.length; j++) {
            if (!used[j] && same(norm(timed[j][2]), n)) { WD.push({ el: w, a: +timed[j][0], b: +timed[j][1] }); used[j] = 1; return; }
          }
        });
      });
      WD.sort(function (x, y) { return x.a - y.a; });
    })(JSON.parse(wcfg.textContent));
    var WORD_LEAD = 0.02;
    function wordAt(t) {
      var lo = 0, hi = WD.length - 1, r = -1;
      while (lo <= hi) { var m = (lo + hi) >> 1; if (WD[m].a <= t + WORD_LEAD) { r = m; lo = m + 1; } else hi = m - 1; }
      return r >= 0 && t < WD[r].b + 0.3 ? WD[r] : null;
    }
    function underline(w) {
      if (w === wOn) return;
      if (wOn) wOn.el.classList.remove('w-on');
      wOn = w;
      if (w) w.el.classList.add('w-on');
    }
    function wordTick() {
      if (!WD.length || src !== R || paused() || done) { wRun = false; return; }
      underline(wordAt(now()));
      requestAnimationFrame(wordTick);
    }
    function words() { if (WD.length && !wRun && src === R && !paused()) { wRun = true; requestAnimationFrame(wordTick); } }
    var V = null, kv = null, sw = null;
    var src = R;

    function now() { return src.now(); }
    function paused() { return src.paused(); }
    function target(i) { return src.target(i); }
    function which(t) { return src.which(t); }
    function seek(t) { src.seek(t); }
    function play() { src.play(); }
    function edge() {
      var e = view().bottom, t = sw && sw.parentNode && sw.getBoundingClientRect();
      return t && t.height ? Math.min(e, t.top) : e;
    }
    function box(i) {
      var top = Infinity, bottom = -Infinity;
      (blocks[i] || []).forEach(function (el) { var r = el.getBoundingClientRect(); if (r.height) { top = Math.min(top, r.top); bottom = Math.max(bottom, r.bottom); } });
      return top < bottom ? { top: top, bottom: bottom } : null;
    }
    function mark(i) {
      if (i === cur) return;
      (blocks[cur] || []).forEach(function (el) { el.classList.remove('ra-on'); });
      cur = i;
      (blocks[i] || []).forEach(function (el) { el.classList.add('ra-on'); });
      ink();
    }
    function follow(i, always) {
      if (kv && kv.big()) return;
      var r = box(i); if (!r) return;
      var v = view(), h = v.bottom - v.top;
      var y = r.bottom - r.top > h * 0.6 ? r.top - v.top - h * 0.12 : (r.top + r.bottom) / 2 - (v.top + h / 2);
      if (!always && Math.abs(y) < h * 0.08) return;
      var to = Math.max(0, Math.min(document.documentElement.scrollHeight - window.innerHeight, window.scrollY + y));
      if (Math.abs(to - window.scrollY) < 2) return;
      glide = Date.now();
      window.scrollTo({ top: to, behavior: calm && calm.matches ? 'auto' : 'smooth' });
    }

    var back = document.createElement('button');
    back.type = 'button'; back.className = 'ra-back'; back.hidden = true;
    back.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M9 14 4 9l5-5"/><path d="M4 9h10.5a5.5 5.5 0 0 1 0 11H11"/></svg>Back to where you left off';
    document.body.appendChild(back);
    function place() { back.style.bottom = Math.max(12, window.innerHeight - edge() + 10) + 'px'; }
    function showBack() { place(); back.hidden = false; }
    function hideBack() { back.hidden = true; }
    back.addEventListener('click', function () {
      var l = left; left = null; hideBack();
      if (!l || !src) return;
      done = false; mark(which(l.t)); seek(l.t); follow(cur, true);
    });
    window.addEventListener('resize', function () { if (!back.hidden) place(); });

    function moveTo(i, how) {
      if (!src) return;
      wake();
      if (how === 'tap') {
        left = null;
        hideBack();
        done = false;
        mark(i);
        seek(target(i));
        play();
        savePos();
        return;
      }
      if (i === cur && how === 'scroll') { savePos(); return; }
      if (left && left.i === i) {
        var t = left.t; left = null; hideBack(); done = false; mark(i); seek(t);
        if (how === 'play') play();
        savePos();
        return;
      }
      if (!left && cur >= 0 && !done && i !== cur && live) left = { t: now(), i: cur };
      done = false; mark(i); seek(target(i));
      if (left) { left.at = target(i); showBack(); }
      if (how === 'play') play();
      savePos();
    }
    function tick() {
      if (!src || !live || done || pending !== null) return;
      var t = now(), i = which(t);
      if (i === cur) return;
      if (cur >= 0 && src.holds && src.holds(cur, i)) return;
      mark(i);
      if (!byHand && !touching && !(calm && calm.matches)) follow(i);
    }
    function wake() {
      if (!live) {
        live = true;
        root.classList.add('ra-live');
        if (audio) audio.setAttribute('data-walk-bar', 'open');
        syncBar();
      }
    }
    function played() { wake(); done = false; tick(); ink(); words(); }
    function moved() {
      if (left && !paused() && now() - left.at > 15) { left = null; hideBack(); }
      tick();
      ink();
      savePos();
      if (WD.length && src === R) { if (paused()) underline(wordAt(now())); else words(); }
    }
    function halted() { if (left && now() - left.at > 1) { left = null; hideBack(); } ink(); savePos(); }
    function ended() { done = true; mark(-1); left = null; hideBack(); underline(null); }
    readAt = function () {
      if (!src || !live || done || cur < 0) return null;
      var t = now();
      return function (i) { return i < 0 || i === cur || src.reached(i, t); };
    };

    try {
      if (!isReload) {
        var saved = sessionStorage.getItem(posKey);
        if (saved) {
          var p = JSON.parse(saved);
          if (p && p.open) {
            wake();
            if (typeof p.i === 'number' && p.i >= 0) mark(p.i);
            if (typeof p.t === 'number' && p.t > 0 && R) {
              if (audio) {
                if (audio.readyState >= 1) {
                  try { audio.currentTime = p.t; } catch (e) {}
                } else {
                  audio.addEventListener('loadedmetadata', function () {
                    try { audio.currentTime = p.t; } catch (e) {}
                  }, { once: true });
                }
              }
            }
          }
        }
      }
    } catch (e) {}

    if (R) {
      audio.addEventListener('loadedmetadata', function () { if (!app && src === R && pending !== null) { var t = pending; pending = null; audio.currentTime = t; } });
      audio.addEventListener('play', function () { if (app) return; if (src !== R) toMode('reading'); played(); });
      audio.addEventListener('timeupdate', function () { if (!app && src === R) moved(); });
      audio.addEventListener('pause', function () { if (!app && src === R) halted(); });
      audio.addEventListener('seeked', function () { if (!app && src === R) tick(); });
      audio.addEventListener('ended', function () { if (!app && src === R) ended(); });
      heard.push(function (was) {
        if (!was && !audio.paused) {
          var at = audio.currentTime;
          audio.pause(); seek(at); play();
          return;
        }
        if (src !== R) {
          if (app.playing && !app.ended && !(was && was.playing)) toMode('reading'); else return;
        }
        if (was && was.ended && !app.ended) done = false;
        if (pending !== null) {
          if (Math.abs(app.t - pending) > 1 && Date.now() - sought < 2500) { app.t = pending; app.at = Date.now(); return; }
          pending = null;
        }
        if (app.ended) { if (!was || !was.ended) { wake(); ended(); } return; }
        if (app.playing && !(was && was.playing)) return played();
        if (!app.playing && was && was.playing) return halted();
        if (app.t > 0.05) wake();
        moved();
      });
    }

    if (KV) (function () {
      var VT = KV.vt || [], cues = [];
      VT.forEach(function (t, i) { if (typeof t === 'number') cues.push([t, i]); });
      cues.sort(function (a, b) { return a[0] - b[0] || a[1] - b[1]; });
      var start = typeof KV.start === 'number' ? KV.start : cues.length ? Math.max(0, cues[0][0] - 2) : 0;
      function at(i) {
        for (var j = Math.min(i, VT.length - 1); j >= 0; j--) if (typeof VT[j] === 'number') return VT[j];
        return start;
      }
      function when(t) {
        var lo = 0, hi = cues.length - 1, r = -1;
        while (lo <= hi) { var m = (lo + hi) >> 1; if (cues[m][0] - 0.35 <= t) { r = m; lo = m + 1; } else hi = m - 1; }
        return r < 0 ? 0 : cues[r][1];
      }
      var yt = null, ready = false, dead = false, st = -1, ever = false, intent = false, cued = start, want = null, wantPlay = false;
      var hintT = 0, lastT = -1, dur = 0, rate = 1, stoppedAt = 0;
      V = {
        now: function () { return pending !== null ? pending : time(); },
        paused: function () { return !playing(); },
        target: function (i) { return typeof VT[i] === 'number' ? VT[i] + 0.15 : at(i); },
        which: when,
        holds: function (c, i) { return typeof VT[c] !== 'number' && when(at(c)) === i; },
        reached: function (i, t) { return at(i) - 0.35 <= t; },
        seek: function (t) { pending = t; sought = Date.now(); seekTo(t); },
        play: function () { playIt(); },
        pause: function () { pauseIt(); }
      };
      var name = (KV.label || '').replace(/^\s*watch\s+/i, '') || 'the video';
      name = name.charAt(0).toUpperCase() + name.slice(1);
      var SVG = {
        mini: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" aria-hidden="true" focusable="false"><rect x="3" y="5" width="18" height="14" rx="2"/><rect x="11.5" y="11" width="7.5" height="6" rx="1" fill="currentColor" stroke="none"/></svg>',
        top: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" aria-hidden="true" focusable="false"><rect x="3" y="4" width="18" height="16" rx="2"/><rect x="3" y="4" width="18" height="7" rx="2" fill="currentColor" stroke="none"/></svg>',
        full: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/></svg>',
        hide: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true" focusable="false"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11"/></svg>',
        video: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" aria-hidden="true" focusable="false"><rect x="3" y="5" width="18" height="14" rx="3"/><path d="M10 9.2v5.6l4.8-2.8z" fill="currentColor"/></svg>',
        reading: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true" focusable="false"><path d="M4 15v-3a8 8 0 0 1 16 0v3"/><rect x="3.5" y="14" width="4" height="6" rx="1.6"/><rect x="16.5" y="14" width="4" height="6" rx="1.6"/></svg>'
      };
      var sizes = { mini: 'Small player', top: 'Player at the top', full: 'Big player', hide: 'Close the video' };
      var size = 'top', shown = 'top', corner = 'tr';
      try { var saved = localStorage.getItem('eb-notes-video'); if (/^(top|mini|hide)$/.test(saved)) size = saved; } catch (e) {}
      if (size !== 'hide') shown = size;

      var pane = document.createElement('div');
      pane.id = 'kv'; pane.className = 'kv kv-' + size;
      pane.setAttribute('role', 'region'); pane.setAttribute('aria-label', name + ', the video');
      pane.innerHTML = '<div class="kv-strip"><span class="kv-grip" aria-hidden="true"></span><span class="kv-lab"></span>' +
        '<span class="kv-note" role="status" aria-live="polite"></span>' +
        ['mini', 'top', 'full', 'hide'].map(function (m) { return '<button type="button" data-m="' + m + '" aria-label="' + sizes[m] + '" title="' + sizes[m] + '">' + SVG[m] + '</button>'; }).join('') +
        '</div><div class="kv-frame"><div id="kv-yt"></div></div>';
      pane.querySelector('.kv-lab').textContent = name + ' · YouTube';
      var note = pane.querySelector('.kv-note'), strip = pane.querySelector('.kv-strip');
      document.body.appendChild(pane);
      var pill = document.createElement('button');
      pill.type = 'button'; pill.className = 'kv-pill'; pill.setAttribute('aria-label', 'Show the video');
      pill.innerHTML = '<span aria-hidden="true">▶ Video</span>';
      document.body.appendChild(pill);

      var bar = document.createElement('div');
      bar.className = 'kvbar'; bar.setAttribute('role', 'region'); bar.setAttribute('aria-label', 'Video controls');
      bar.innerHTML =
        '<button type="button" class="wsk" data-k="back" aria-label="Back 10 seconds">&#8634;10</button>' +
        '<button type="button" class="wp" data-k="play" aria-label="Play the video">&#9654;</button>' +
        '<button type="button" class="wsk" data-k="fwd" aria-label="Forward 10 seconds">10&#8635;</button>' +
        '<div class="wt"><div class="wl"></div><div class="wr" data-k="seek" role="slider" tabindex="0" aria-label="Seek the video" aria-valuemin="0" aria-valuemax="0" aria-valuenow="0"><div class="wf"></div></div></div>' +
        '<button type="button" class="wsp" data-k="speed" aria-label="Video speed 1×">1×</button>';
      document.body.appendChild(bar);
      var playB = bar.querySelector('[data-k=play]'), fill = bar.querySelector('.wf'), lab = bar.querySelector('.wl');
      var rail = bar.querySelector('.wr'), spB = bar.querySelector('[data-k=speed]');
      if (R) {
        sw = document.createElement('div');
        sw.className = 'kv-sw'; sw.setAttribute('role', 'group'); sw.setAttribute('aria-label', 'Play the video or the reading');
        sw.innerHTML = '<button type="button" data-sw="video">' + SVG.video + 'Video</button><button type="button" data-sw="reading">' + SVG.reading + 'Reading</button>';
        sw.addEventListener('click', function (e) { var b = e.target.closest('[data-sw]'); if (b) toMode(b.getAttribute('data-sw'), true); });
      }
      if (window.GoScreenless || (window.webkit && window.webkit.messageHandlers && window.webkit.messageHandlers.app)) root.classList.add('kv-app');
      root.classList.add('kv-on');

      function fmt(t) { t = Math.max(0, Math.floor(t || 0)); var h = Math.floor(t / 3600), m = Math.floor(t / 60) % 60, s = ('0' + (t % 60)).slice(-2); return h ? h + ':' + ('0' + m).slice(-2) + ':' + s : m + ':' + s; }
      function time() { return ready && ever ? (yt.getCurrentTime() || 0) : cued; }
      function playing() { return st === 1 || (st === 3 && intent); }
      function paint() {
        var d = dur, c = time(), on = playing();
        fill.style.width = d ? Math.min(100, 100 * c / d) + '%' : '0';
        lab.textContent = (d ? fmt(c) + ' / ' + fmt(d) + ' · ' : '') + name + ' · YouTube';
        playB.innerHTML = on ? '&#10073;&#10073;' : '&#9654;';
        playB.setAttribute('aria-label', on ? 'Pause the video' : 'Play the video');
        rail.setAttribute('aria-valuemax', String(Math.round(d)));
        rail.setAttribute('aria-valuenow', String(Math.round(c)));
        rail.setAttribute('aria-valuetext', fmt(c) + ' of ' + fmt(d));
      }
      function hint(on) {
        pane.classList.toggle('kv-ask', on);
        note.textContent = on ? 'Tap ▶ on the video to start' : '';
      }
      function load() {
        if (yt || dead) return;
        yt = {};
        var go = function () {
          yt = new YT.Player('kv-yt', {
            host: 'https://www.youtube-nocookie.com', videoId: KV.id, width: '100%', height: '100%',
            playerVars: { playsinline: 1, rel: 0, start: Math.floor(cued), origin: location.origin, enablejsapi: 1 },
            events: {
              onReady: function () {
                ready = true; dur = yt.getDuration() || 0;
                var ifr = yt.getIframe && yt.getIframe(); if (ifr) ifr.setAttribute('title', name + ' (YouTube video player)');
                if (want !== null) { var t = want; want = null; seekNow(t); }
                if (wantPlay) { wantPlay = false; playNow(); }
                paint();
              },
              onStateChange: function (e) { changed(e.data); },
              onError: function (e) { if (e.data === 100 || e.data === 101 || e.data === 150) gone(); }
            }
          });
        };
        if (window.YT && YT.Player) return go();
        var prev = window.onYouTubeIframeAPIReady;
        window.onYouTubeIframeAPIReady = function () { if (typeof prev === 'function') { try { prev(); } catch (e) {} } go(); };
        var s = document.createElement('script');
        s.src = 'https://www.youtube.com/iframe_api'; s.async = true; s.onerror = gone;
        document.head.appendChild(s);
        setTimeout(function () { if (!ready) gone(); }, 30000);
      }
      function gone() {
        if (dead) return;
        dead = true;
        [pane, pill, bar, sw].forEach(function (x) { if (x && x.parentNode) x.parentNode.removeChild(x); });
        document.body.style.paddingTop = '';
        root.style.removeProperty('--kv-top'); root.style.removeProperty('--kv-cover');
        root.classList.remove('kv-on', 'kv-video', 'ra-taps');
        early = false;
        if (src === V) { src = R; pending = null; if (!R) { mark(-1); live = false; } }
        V = null; kv = null; sw = null;
        relabel(false);
        paintMode();
      }
      function changed(s) {
        if (dead || s === st) return;
        st = s;
        if (s === 1) {
          if (!intent && Date.now() - stoppedAt < 2500) { yt.pauseVideo(); return; }
          ever = true; intent = true; hint(false);
          if (src !== V) toMode('video');
          if (R && !R.paused()) R.pause();
          played();
        } else if (s === 2) { intent = false; if (src === V) halted(); }
        else if (s === 0) { intent = false; if (src === V) ended(); }
        paint();
      }
      var cueT = 0;
      function cue() { if (!ever && ready) yt.cueVideoById({ videoId: KV.id, startSeconds: cued }); }
      function seekNow(t) {
        t = Math.max(0, dur ? Math.min(t, dur - 1) : t);
        if (!ever) {
          cued = t; lastT = t;
          clearTimeout(cueT);
          cueT = setTimeout(function () { if (!intent) cue(); }, 0);
          return;
        }
        yt.seekTo(t, true);
      }
      function seekTo(t) { load(); if (!ready) { want = t; cued = t; return; } seekNow(t); }
      function playNow() {
        intent = true;
        if (!ever) yt.seekTo(cued, true);
        yt.playVideo();
        clearTimeout(hintT);
        var t0 = Date.now();
        (function check(ms) {
          hintT = setTimeout(function () {
            if (!intent || st === 1) return;
            if (st === 3 && Date.now() - t0 < 7000) return check(2000);
            cue();
            hint(true);
          }, ms);
        })(2600);
      }
      function playIt() { load(); intent = true; if (!ready) { wantPlay = true; return; } playNow(); }
      function pauseIt() { intent = false; wantPlay = false; stoppedAt = Date.now(); clearTimeout(hintT); hint(false); if (ready) yt.pauseVideo(); }
      setInterval(function () {
        if (!ready || dead) return;
        var s = yt.getPlayerState();
        if (s !== st) changed(s);
        var t = time();
        if (Math.abs(t - lastT) > 0.04) {
          lastT = t;
          if (src === V && ever) {
            if (pending !== null) { if (Math.abs(t - pending) < 1.5 || Date.now() - sought > 3000) pending = null; }
            if (pending === null) moved();
          }
        }
        paint();
      }, 250);

      function setSize(m) {
        if (dead) return;
        if (m === 'top' || m === 'mini') shown = m;
        size = m;
        pane.className = 'kv kv-' + m + (m === 'mini' ? ' kv-' + corner : '') + (note.textContent ? ' kv-ask' : '');
        pane.hidden = m === 'hide';
        pill.hidden = m !== 'hide';
        pane.style.left = pane.style.top = '';
        pane.querySelectorAll('[data-m]').forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-m') === m)); });
        if (m !== 'hide') load();
        pad();
        lift();
        try { localStorage.setItem('eb-notes-video', m === 'full' ? shown : m); } catch (e) {}
        ink();
      }
      function pad() {
        var h = size === 'top' ? Math.round(pane.getBoundingClientRect().height) : 0, was = parseFloat(document.body.style.paddingTop) || 0;
        if (size === 'top' && h < 240) return;
        var r = size === 'mini' && pane.getBoundingClientRect(), cover = h || (r && r.height && r.top < window.innerHeight / 2 ? Math.round(r.bottom) : 0);
        root.style.setProperty('--kv-cover', cover + 'px');
        root.style.setProperty('--kv-top', h + 'px');
        if (h === was) return;
        document.body.style.paddingTop = h ? h + 'px' : '';
        if (window.scrollY > 0) { glide = Date.now(); window.scrollBy(0, h - was); }
      }
      function lift() {
        var b = document.querySelector(src === V ? '.kvbar' : '.walkbar'), r = b && b.getBoundingClientRect(), top = r && r.height ? r.top : window.innerHeight;
        var t = sw && sw.parentNode && sw.getBoundingClientRect();
        if (t && t.height) top = Math.min(top, t.top);
        root.style.setProperty('--kv-lift', Math.round(window.innerHeight - top + 12) + 'px');
        root.style.setProperty('--kv-bar', Math.round(window.innerHeight - top) + 'px');
      }
      strip.addEventListener('click', function (e) {
        var b = e.target.closest('[data-m]'); if (!b) return;
        var m = b.getAttribute('data-m');
        if (m === 'hide') toMode('reading', true); else setSize(m === size && m === 'full' ? shown : m);
      });
      pill.addEventListener('click', function () { toMode('video', true); });
      document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && size === 'full') setSize(shown); });
      window.addEventListener('resize', function () { if (!dead) { pad(); lift(); } });
      var drag = null;
      strip.addEventListener('pointerdown', function (e) {
        if (size !== 'mini' || e.button || e.target.closest('button')) return;
        e.preventDefault();
        var r = pane.getBoundingClientRect();
        drag = { dx: e.clientX - r.left, dy: e.clientY - r.top, moved: false };
        try { strip.setPointerCapture(e.pointerId); } catch (x) {}
      });
      strip.addEventListener('pointermove', function (e) {
        if (!drag) return;
        drag.moved = true;
        pane.classList.remove('kv-tl', 'kv-tr', 'kv-bl', 'kv-br');
        pane.style.left = Math.max(0, Math.min(window.innerWidth - pane.offsetWidth, e.clientX - drag.dx)) + 'px';
        pane.style.top = Math.max(0, Math.min(window.innerHeight - pane.offsetHeight, e.clientY - drag.dy)) + 'px';
      });
      function drop() {
        if (!drag) return;
        var moved = drag.moved; drag = null;
        if (!moved) return;
        var r = pane.getBoundingClientRect();
        corner = (r.top + r.height / 2 > window.innerHeight / 2 ? 'b' : 't') + (r.left + r.width / 2 > window.innerWidth / 2 ? 'r' : 'l');
        setSize('mini');
      }
      strip.addEventListener('pointerup', drop);
      strip.addEventListener('pointercancel', drop);

      bar.addEventListener('click', function (e) {
        var b = e.target.closest('[data-k]'); if (!b) return;
        var k = b.getAttribute('data-k');
        if (k === 'play') { if (playing()) pauseIt(); else playIt(); }
        else if (k === 'back' || k === 'fwd') { if (ever) seekTo(Math.max(0, time() + (k === 'back' ? -10 : 10))); }
        else if (k === 'speed') {
          var steps = [1, 1.25, 1.5, 2]; rate = steps[(steps.indexOf(rate) + 1) % steps.length];
          if (ready) yt.setPlaybackRate(rate);
          spB.textContent = (rate === 1 ? '1' : String(rate)) + '×'; spB.classList.toggle('on', rate !== 1); spB.setAttribute('aria-label', 'Video speed ' + spB.textContent);
        } else if (k === 'seek' && dur) {
          var r = rail.getBoundingClientRect(), t = dur * Math.min(1, Math.max(0, (e.clientX - r.left) / r.width));
          if (ever) seekTo(t); else { moveTo(when(t), 'jump'); seekTo(t); }
        }
        paint();
      });
      rail.addEventListener('keydown', function (e) {
        var step = { ArrowLeft: -5, ArrowDown: -5, ArrowRight: 5, ArrowUp: 5, PageDown: -30, PageUp: 30 }[e.key];
        if (!dur || !ever) return;
        if (e.key === 'Home') seekTo(0);
        else if (e.key === 'End') seekTo(dur - 1);
        else if (step) seekTo(Math.max(0, Math.min(dur - 1, time() + step)));
        else return;
        e.preventDefault(); paint();
      });

      function relabel(here) {
        document.querySelectorAll('a[data-kv-t] .vh').forEach(function (s) { s.textContent = here ? ' (plays the video here from this moment)' : ' (opens the video at this moment, in a new tab)'; });
        document.querySelectorAll('a[data-kv-watch] .vh').forEach(function (s) { s.textContent = here ? ' (plays the video on this page)' : ' (opens YouTube in a new tab)'; });
      }
      relabel(true);
      document.addEventListener('click', function (e) {
        if (!V || e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
        var a = e.target.closest && e.target.closest('a[data-kv-t], a[data-kv-watch]');
        if (!a) return;
        e.preventDefault();
        if (a.hasAttribute('data-kv-t')) {
          var b = a.closest('[data-seg]');
          toMode('video');
          if (b) moveTo(+b.getAttribute('data-seg'), 'play'); else { V.seek(+a.getAttribute('data-kv-t')); V.play(); }
        } else {
          toMode('video', true);
          if (V.paused()) V.play();
        }
      });

      kv = { size: function () { return size; }, big: function () { return size === 'full' && !pane.hidden; }, setSize: setSize,
        back: function () { return shown; }, lift: lift };
      V.kv = kv;
      src = size === 'hide' && R ? R : V;
      if (size !== 'hide') load();
      pane.hidden = size === 'hide'; pill.hidden = size !== 'hide';
      setSize(size);
      paint();
    })();

    function toMode(m, carry) {
      if (m === 'video' && !V) return;
      if (kv) kv.setSize(m === 'video' ? (kv.size() === 'hide' ? kv.back() : kv.size()) : 'hide');
      var to = m === 'video' ? V : R;
      if (!to) { if (V) V.pause(); paintMode(); return; }
      if (to === src) { paintMode(); return; }
      var from = src, went = !!from && !from.paused(), was = cur;
      if (from) from.pause();
      src = to; pending = null; left = null; hideBack(); done = false;
      paintMode();
      if (carry && was >= 0) { mark(was); seek(target(was)); if (went) play(); }
      else if (live) tick();
    }
    function paintMode() {
      var vid = !!V && src === V;
      root.classList.toggle('kv-video', vid);
      if (sw) {
        var host = vid ? document.querySelector('.kvbar') : document.querySelector('.walkbar');
        if (host && sw.parentNode !== host) host.appendChild(sw);
        sw.querySelectorAll('[data-sw]').forEach(function (b) { b.setAttribute('aria-pressed', String((b.getAttribute('data-sw') === 'video') === vid)); });
      }
      if (kv) kv.lift();
      if (!back.hidden) place();
      ink();
    }
    paintMode();
    document.addEventListener('DOMContentLoaded', paintMode);

    function input(e) { if (!(e.target && e.target.closest && e.target.closest('.walkbar, .kvbar, .kv, .kv-pill, .ra-back'))) { glide = 0; window.__lnGlide = 0; } }
    function landed() {
      if (window.scrollY < 4) return 0;
      var v = view(), mid = (v.top + v.bottom) / 2, best = Math.max(cur, 0), bd = Infinity;
      for (var i = 0; i < n; i++) {
        var r = box(i); if (!r) continue;
        var d = r.top > mid ? r.top - mid : r.bottom < mid ? mid - r.bottom : 0;
        if (d < bd) { bd = d; best = i; }
      }
      return best;
    }
    function near(i) { var r = i >= 0 && box(i), v = view(), h = v.bottom - v.top; return !!r && r.top < v.top + h * 0.62 && r.bottom > v.top + h * 0.38; }
    function stopped() {
      clearTimeout(quiet);
      if (touching) return;
      glide = 0;
      if (!byHand) return;
      byHand = false;
      var i = landed();
      if (i !== cur && !near(cur)) moveTo(i, 'scroll');
    }
    function settle(ms) { clearTimeout(quiet); quiet = setTimeout(stopped, ms); }
    window.addEventListener('wheel', input, { passive: true });
    window.addEventListener('touchstart', function (e) { touching = true; input(e); }, { passive: true });
    ['touchend', 'touchcancel'].forEach(function (ev) { window.addEventListener(ev, function () { touching = false; if (byHand) settle(260); }, { passive: true }); });
    window.addEventListener('keydown', function (e) { if (/^(Arrow(Up|Down)|Page(Up|Down)|Home|End| )$/.test(e.key)) input(e); });
    window.addEventListener('scroll', function () {
      if (!live) return;
      if ((!glide || Date.now() - glide > 1500) && (!window.__lnGlide || Date.now() - window.__lnGlide > 1500)) byHand = true;
      settle(260);
    }, { passive: true });
    window.addEventListener('scrollend', function () { if (!touching) settle(160); });

    document.addEventListener('click', function (e) {
      if (e.defaultPrevented || e.button || !src) return;
      var t = e.target, o = t.closest && t.closest('.outline a[href^="#p"]');
      if (o) {
        if (!live) return;
        var h = document.querySelector(o.getAttribute('href') + ' [data-seg]');
        if (h) { glide = Date.now(); moveTo(+h.getAttribute('data-seg'), 'jump'); }
        return;
      }
      if (!live && !early) return;
      if (!t.closest || t.closest('a, button, input, label, select, textarea, summary, .walkbar, .kvbar, .kv, .kv-pill')) return;
      var s = window.getSelection && window.getSelection();
      if (s && !s.isCollapsed && String(s).trim()) return;
      var b = t.closest('[data-seg]');
      if (!b && t.closest) {
        var container = t.closest('.point, .card, section, header, blockquote, .status, [data-point]');
        if (container) b = container.querySelector('[data-seg]');
      }
      if (b) moveTo(+b.getAttribute('data-seg'), 'tap');
    });
  })(times ? JSON.parse(times.textContent) : null);

  function relay() {
    made.forEach(function (a) {
      if (!a.isShowing || !a.isShowing()) return;
      var an = a.animate;
      a.animate = false; a.hide(); a.show(); a.animate = an;
    });
    ink();
  }
  var tbtn = document.getElementById('times');
  if (tbtn) {
    var setTimes = function (on) {
      root.classList.toggle('show-times', on);
      tbtn.classList.toggle('on', on);
      tbtn.setAttribute('aria-pressed', on ? 'true' : 'false');
    };
    var tOn = false;
    try { tOn = localStorage.getItem('ln-times') === '1'; } catch (e) {}
    setTimes(tOn);
    tbtn.hidden = false;
    tbtn.addEventListener('click', function () {
      var on = !root.classList.contains('show-times');
      setTimes(on);
      try { localStorage.setItem('ln-times', on ? '1' : '0'); } catch (e) {}
      requestAnimationFrame(relay);
    });
  }
  var caps = document.getElementById('captions');
  if (caps) (function () {
    var det = caps.querySelector('details'), rb = document.getElementById('cap-replay');
    var c0 = +caps.getAttribute('data-clock0') || 0, bar = null, run = null, touched = 0;
    if (det) det.addEventListener('toggle', function () { requestAnimationFrame(relay); });
    ['wheel', 'touchmove', 'keydown'].forEach(function (ev) { window.addEventListener(ev, function () { touched = Date.now(); }, { passive: true }); });
    function clockAt(t) {
      var v = Math.round(c0 + Math.max(0, t)), h = Math.floor(v / 3600) % 24, m = Math.floor(v % 3600 / 60), s = v % 60;
      return (h % 12 || 12) + ':' + (m < 10 ? '0' : '') + m + ':' + (s < 10 ? '0' : '') + s + (h < 12 ? ' AM' : ' PM');
    }
    function stop() {
      if (!run) return;
      run.stop = true; run = null;
      caps.querySelectorAll('.rp-hide').forEach(function (e) { e.classList.remove('rp-hide'); });
      if (bar) bar.hidden = true;
      if (rb) rb.setAttribute('aria-pressed', 'false');
      requestAnimationFrame(relay);
    }
    if (!rb) return;
    rb.hidden = false;
    rb.addEventListener('click', function () {
      if (run) return stop();
      if (det) det.open = true;
      var items = [].slice.call(caps.querySelectorAll('.caplist [data-vt]'));
      var end = items.reduce(function (a, e) { return Math.max(a, +e.getAttribute('data-vt') || 0); }, 0) + 2;
      if (!bar) {
        bar = document.createElement('div');
        bar.className = 'rpbar';
        bar.setAttribute('role', 'status');
        bar.innerHTML = '<span class="rt"></span><button type="button" class="sp">20×</button><button type="button" class="st">Show all</button>';
        document.body.appendChild(bar);
        bar.querySelector('.st').addEventListener('click', stop);
        bar.querySelector('.sp').addEventListener('click', function () {
          if (!run) return;
          var st = [1, 5, 20, 60];
          run.speed = st[(st.indexOf(run.speed) + 1) % st.length];
          this.textContent = run.speed + '×';
        });
      }
      bar.hidden = false;
      bar.querySelector('.sp').textContent = '20×';
      rb.setAttribute('aria-pressed', 'true');
      var me = run = { stop: false, t: -1, speed: 20, last: Date.now(), moved: 0 };
      items.forEach(function (e) { e.classList.add('rp-hide'); });
      caps.scrollIntoView({ behavior: still ? 'auto' : 'smooth', block: 'start' });
      (function tick() {
        if (me.stop) return;
        var now = Date.now(), newest = null, next = Infinity;
        me.t += (now - me.last) / 1000 * me.speed; me.last = now;
        items.forEach(function (e) { if (e.classList.contains('rp-hide')) next = Math.min(next, +e.getAttribute('data-vt') || 0); });
        if (next < Infinity && next - me.t > 20) me.t = next - 2;
        items.forEach(function (e) {
          if (!e.classList.contains('rp-hide') || (+e.getAttribute('data-vt') || 0) > me.t) return;
          e.classList.remove('rp-hide');
          if (e.classList.contains('cl') && !still) { e.classList.remove('rp-in'); void e.offsetWidth; e.classList.add('rp-in'); }
          newest = e;
        });
        bar.querySelector('.rt').textContent = 'Replay · ' + clockAt(me.t);
        if (newest && now - touched > 5000 && now - me.moved > 700) { me.moved = now; newest.scrollIntoView({ behavior: still ? 'auto' : 'smooth', block: 'center' }); }
        if (me.t >= end) return stop();
        setTimeout(tick, 100);
      })();
    });
  })();

  var links = [].slice.call(document.querySelectorAll('.outline a[href^="#p"]'));
  if (links.length && 'IntersectionObserver' in window) {
    var byId = {};
    links.forEach(function (a) { (byId[a.getAttribute('href').slice(1)] = byId[a.getAttribute('href').slice(1)] || []).push(a); });
    var seen = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (!e.isIntersecting) return;
        links.forEach(function (a) { a.removeAttribute('aria-current'); });
        (byId[e.target.id] || []).forEach(function (a) { a.setAttribute('aria-current', 'location'); });
      });
    }, { rootMargin: '-35% 0px -60% 0px' });
    Object.keys(byId).forEach(function (id) { var el = document.getElementById(id); if (el) seen.observe(el); });
  }
})();

(function () {
  var w = window.webkit && window.webkit.messageHandlers;
  if (window.GoScreenless || (w && (w.app || w.gsPosition))) document.documentElement.classList.add('in-app');
  var bar = document.querySelector('[data-filters]');
  if (!bar) return;
  var parts = [].slice.call(document.querySelectorAll('[data-part]'));
  var btns = [].slice.call(bar.querySelectorAll('.fbtn'));
  var whats = btns.filter(function (b) { return b.hasAttribute('data-what'); }).map(function (b) { return b.getAttribute('data-what'); });
  var shown = bar.querySelector('.shown'), key = 'ln-filters:' + location.pathname;
  var st = { when: '', what: [] };
  try {
    var saved = JSON.parse(sessionStorage.getItem(key) || 'null');
    if (saved && typeof saved === 'object') st = { when: String(saved.when || ''), what: [].concat(saved.what || []).filter(function (x) { return whats.indexOf(x) >= 0; }) };
  } catch (e) {}
  var top = document.createElement('i');
  top.setAttribute('aria-hidden', 'true');
  bar.parentNode.insertBefore(top, bar);
  function visible(p) {
    var when = p.getAttribute('data-when') || '';
    var some = st.what.length > 0 && st.what.length < whats.length;
    if (when) return st.when ? when === st.when : !some;
    return some ? st.what.indexOf(p.getAttribute('data-part')) >= 0 : !st.when || st.what.length === whats.length;
  }
  function apply(moved) {
    var n = 0;
    parts.forEach(function (p) { p.hidden = !visible(p); if (!p.hidden) n++; });
    btns.forEach(function (b) {
      var on = b.hasAttribute('data-when') ? st.when === b.getAttribute('data-when') : st.what.indexOf(b.getAttribute('data-what')) >= 0;
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    var filtered = parts.some(function (p) { return p.hidden; });
    document.documentElement.classList.toggle('filtered', filtered);
    if (shown) {
      shown.hidden = !filtered;
      var lab = shown.querySelector('span');
      if (lab) lab.textContent = 'Showing ' + btns.filter(function (b) { return b.getAttribute('aria-pressed') === 'true'; })
        .map(function (b) { return (b.querySelector('span') || b).textContent.trim(); }).join(' + ') + ' only';
    }
    try { sessionStorage.setItem(key, JSON.stringify(st)); } catch (e) {}
    var y = top.getBoundingClientRect().top + window.pageYOffset + (parseFloat(getComputedStyle(bar).marginTop) || 0);
    document.body.style.minHeight = filtered ? Math.ceil(y + window.innerHeight) + 'px' : '';
    if (moved && window.pageYOffset > y) window.scrollTo(0, y);
    setTimeout(function () { window.dispatchEvent(new Event('resize')); }, 30);
  }
  btns.forEach(function (b) {
    b.addEventListener('click', function () {
      if (b.hasAttribute('data-when')) st.when = st.when === b.getAttribute('data-when') ? '' : b.getAttribute('data-when');
      else {
        var x = b.getAttribute('data-what'), i = st.what.indexOf(x);
        if (i >= 0) st.what.splice(i, 1); else st.what.push(x);
      }
      apply(true);
    });
  });
  var all = bar.querySelector('[data-show-all]');
  if (all) all.addEventListener('click', function () { st = { when: '', what: [] }; apply(true); });
  if ('IntersectionObserver' in window) {
    var seen = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (!e.isIntersecting || document.documentElement.classList.contains('filtered')) return;
        var p = e.target, sel = p.getAttribute('data-when') ? '[data-when="' + p.getAttribute('data-when') + '"]' : '[data-what="' + p.getAttribute('data-part') + '"]';
        btns.forEach(function (b) { b.classList.toggle('seen', b.matches(sel)); });
      });
    }, { rootMargin: '-30% 0px -60% 0px' });
    parts.forEach(function (p) { seen.observe(p); });
  }
  apply(false);
})();

(function () {
  var pager = document.querySelector('[data-pager]');
  if (!pager || document.documentElement.classList.contains('in-app')) return;
  var links = [].slice.call(pager.querySelectorAll('a[href]'));
  var at = links.findIndex(function (a) { return a.getAttribute('aria-current') === 'page'; });
  if (at < 0 || links.length < 2) return;
  var cur = links[at];
  if (cur.scrollIntoView) try { cur.scrollIntoView({ block: 'nearest', inline: 'center' }); } catch (e) {}
  var x0 = null, y0 = 0, t0 = 0;
  document.addEventListener('touchstart', function (e) {
    var t = e.target;
    while (t && t !== document.body) { if (t.scrollWidth > t.clientWidth + 4 && /auto|scroll/.test(getComputedStyle(t).overflowX)) { x0 = null; return; } t = t.parentNode; }
    x0 = e.touches[0].clientX; y0 = e.touches[0].clientY; t0 = Date.now();
  }, { passive: true });
  document.addEventListener('touchend', function (e) {
    if (x0 == null) return;
    var dx = e.changedTouches[0].clientX - x0, dy = e.changedTouches[0].clientY - y0;
    x0 = null;
    if (Math.abs(dx) < 80 || Math.abs(dy) > 50 || Date.now() - t0 > 700) return;
    var go = links[at + (dx < 0 ? 1 : -1)];
    if (go) location.href = go.getAttribute('href');
  }, { passive: true });
})();

(function () {
  if (typeof window === 'undefined' || !window.localStorage) return;
  var key = 'kp-pos:' + location.pathname;
  if (location.hash && location.hash.length > 1) {
    try {
      localStorage.removeItem(key);
      if (window.sessionStorage) sessionStorage.removeItem('keep-my-place');
    } catch (e) {}
    return;
  }
  var timer = null, lastSave = Date.now(), interacted = false;
  var isRestoring = false, restoringTimer = null;
  var hadInitialSession = false;
  try {
    var initSess = JSON.parse(sessionStorage.getItem('keep-my-place') || 'null');
    if (initSess && initSess.d) hadInitialSession = true;
  } catch (e) {}

  function findDomain() {
    try {
      if (typeof document === 'undefined' || !document.querySelectorAll) return null;
      var mid = window.innerHeight ? window.innerHeight / 2 : 400;
      var el = document.elementFromPoint ? document.elementFromPoint((window.innerWidth || 390) / 2, mid) : null;
      var row = el && el.closest ? el.closest('[data-d]') : null;
      if (row && row.getAttribute('data-d')) return row.getAttribute('data-d');
      var rows = document.querySelectorAll('[data-d]');
      if (!rows || rows.length === 0) return null;
      var best = null, bd = Infinity;
      for (var i = 0; i < rows.length; i++) {
        var r = rows[i].getBoundingClientRect ? rows[i].getBoundingClientRect() : null;
        if (!r) continue;
        var dist = Math.abs((r.top + r.bottom) / 2 - mid);
        if (dist < bd) { bd = dist; best = rows[i]; }
      }
      return best ? best.getAttribute('data-d') : null;
    } catch (e) {
      return null;
    }
  }

  function readPlace() {
    try {
      var raw = localStorage.getItem(key);
      if (!raw) return null;
      var d = JSON.parse(raw);
      if (!d || typeof d.y !== 'number') return null;
      if (!d.t || (Date.now() - d.t) > 86400000) {
        localStorage.removeItem(key);
        try { if (window.sessionStorage) sessionStorage.removeItem('keep-my-place'); } catch (e) {}
        return null;
      }
      return d;
    } catch (e) {
      return null;
    }
  }

  function savePlace() {
    try {
      var y = Math.round(window.scrollY || window.pageYOffset || 0);
      if (y <= 0) {
        localStorage.removeItem(key);
        try { if (window.sessionStorage) sessionStorage.removeItem('keep-my-place'); } catch (e) {}
        return;
      }
      if (!interacted && ((window.__lnGlide && (Date.now() - window.__lnGlide < 1000)) || isRestoring)) return;
      localStorage.setItem(key, JSON.stringify({ y: y, t: Date.now() }));
      try {
        if (window.sessionStorage) {
          var domain = findDomain();
          if (domain) sessionStorage.setItem('keep-my-place', JSON.stringify({ d: domain, t: Date.now() }));
          else sessionStorage.removeItem('keep-my-place');
        }
      } catch (e) {}
    } catch (e) {}
  }

  function onScroll() {
    var y = Math.round(window.scrollY || window.pageYOffset || 0);
    if (y <= 0) {
      savePlace();
      return;
    }
    if (!interacted && ((window.__lnGlide && (Date.now() - window.__lnGlide < 1000)) || isRestoring)) return;
    var now = Date.now();
    if (now - lastSave > 150) {
      lastSave = now;
      savePlace();
    }
    clearTimeout(timer);
    timer = setTimeout(savePlace, 200);
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  document.addEventListener('visibilitychange', function () {
    if (document.visibilityState === 'hidden') savePlace();
  });
  window.addEventListener('pagehide', savePlace);

  function onUserInteract() {
    interacted = true;
    isRestoring = false;
    window.__lnGlide = 0;
    clearTimeout(restoringTimer);
  }
  window.addEventListener('wheel', onUserInteract, { passive: true });
  window.addEventListener('touchstart', onUserInteract, { passive: true });
  window.addEventListener('pointerdown', onUserInteract, { passive: true });
  window.addEventListener('keydown', function (e) {
    if (/^(Arrow|Page|Home|End| )/.test(e.key)) onUserInteract();
  }, { passive: true });

  var restoreAttempts = 0;
  function restorePlace() {
    if (interacted) return;
    if (location.hash && location.hash.length > 1) return;
    var saved = readPlace();
    if (!saved || saved.y <= 0) return;
    clearTimeout(restoringTimer);
    window.__lnGlide = Date.now();
    window.scrollTo(0, saved.y);
    restoreAttempts++;
    var currentY = Math.round(window.scrollY || window.pageYOffset || 0);
    try {
      if (window.sessionStorage && !hadInitialSession) {
        var domain = findDomain();
        if (domain) sessionStorage.setItem('keep-my-place', JSON.stringify({ d: domain, t: Date.now() }));
      }
    } catch (e) {}
    if (restoreAttempts < 10 && Math.abs(currentY - saved.y) > 2) {
      isRestoring = true;
      setTimeout(restorePlace, 50);
    } else {
      isRestoring = false;
    }
  }

  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(function () {
      restorePlace();
    }).catch(function () {});
  }
  if (document.readyState === 'complete') {
    restorePlace();
  } else {
    window.addEventListener('DOMContentLoaded', restorePlace);
    window.addEventListener('load', restorePlace);
  }
  setTimeout(restorePlace, 30);
})();

