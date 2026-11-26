/* Atelier Nove — motion engine. Enhances markup by data attributes; never builds UI. */
(function () {
  'use strict';
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var fine = window.matchMedia && window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  /* A canvas thumbnail renders the whole page as one tall frame: keep everything visible there. */
  var realViewport = window.innerHeight < 2200;
  var lerp = function (a, b, t) { return a + (b - a) * t; };
  var clamp = function (v, a, b) { return Math.max(a, Math.min(b, v)); };
  var seen = new WeakSet();
  var io = null;
  var state = { y: 0, lastY: 0, vel: 0, mx: -200, my: -200, cx: -200, cy: -200 };
  var lists = { par: [], scale: [], scrub: [], hs: [], draw: [], marquee: [], skew: [], mag: [], tilt: [], follow: [], counter: [] };

  function vh() { return window.innerHeight; }
  function progressOf(el, start, end) {
    var r = el.getBoundingClientRect();
    var h = vh();
    var s = start == null ? h : start, e = end == null ? -r.height : end;
    return clamp((s - r.top) / (s - e), 0, 1);
  }

  function observe(el) {
    if (!io) { el.classList.add('in'); return; }
    io.observe(el);
  }

  function bind(root) {
    var q = function (sel) { return root.querySelectorAll ? root.querySelectorAll(sel) : []; };
    q('[data-reveal],[data-lines],[data-mask],[data-stagger],[data-chars],[data-line-grow],.wordmark').forEach(function (el) {
      if (seen.has(el)) return; seen.add(el); observe(el);
    });
    var add = function (sel, key, extra) {
      q(sel).forEach(function (el) {
        if (el['_m' + key]) return; el['_m' + key] = 1;
        var o = { el: el }; if (extra) extra(o); lists[key].push(o);
      });
    };
    add('[data-par]', 'par', function (o) { o.img = o.el.firstElementChild; o.amt = parseFloat(o.el.getAttribute('data-par')) || 12; });
    add('[data-scale]', 'scale', function (o) { o.media = o.el.querySelector('[data-scale-media]'); o.img = o.media && o.media.querySelector('img'); o.cap = o.el.querySelectorAll('[data-scale-fade]'); });
    add('[data-scrub]', 'scrub', function (o) { o.words = o.el.querySelectorAll('.w'); });
    add('[data-hscroll]', 'hs', function (o) { o.sticky = o.el.querySelector('.hs-sticky'); o.track = o.el.querySelector('.hs-track'); o.bar = o.el.querySelector('[data-hs-bar]'); });
    add('[data-draw]', 'draw', function (o) {
      o.paths = o.el.querySelectorAll('path,line,polyline,circle');
      o.paths.forEach(function (p) { try { var L = p.getTotalLength(); p.style.strokeDasharray = L; p.style.strokeDashoffset = L; p._L = L; } catch (e) {} });
    });
    add('[data-marquee]', 'marquee', function (o) { o.track = o.el.querySelector('.marquee-track'); o.x = 0; o.dir = parseFloat(o.el.getAttribute('data-marquee')) || -1; });
    add('[data-skew]', 'skew');
    add('[data-counter]', 'counter', function (o) { o.to = parseFloat(o.el.getAttribute('data-counter')) || 0; o.done = false; });
    if (fine && !reduce) {
      q('[data-magnetic]').forEach(function (el) {
        if (el._mmag) return; el._mmag = 1;
        el.addEventListener('mousemove', function (e) {
          var r = el.getBoundingClientRect();
          var x = (e.clientX - r.left - r.width / 2) * 0.32, y = (e.clientY - r.top - r.height / 2) * 0.42;
          el.style.transform = 'translate(' + x.toFixed(1) + 'px,' + y.toFixed(1) + 'px)';
        });
        el.addEventListener('mouseleave', function () { el.style.transform = ''; });
        el.style.transition = (el.style.transition ? el.style.transition + ',' : '') + 'transform .6s cubic-bezier(.2,.7,.1,1)';
      });
      q('[data-tilt]').forEach(function (el) {
        if (el._mtilt) return; el._mtilt = 1;
        var inner = el.querySelector('[data-tilt-inner]');
        el.addEventListener('mousemove', function (e) {
          var r = el.getBoundingClientRect();
          var px = (e.clientX - r.left) / r.width - 0.5, py = (e.clientY - r.top) / r.height - 0.5;
          el.style.transform = 'perspective(1100px) rotateY(' + (px * 8).toFixed(2) + 'deg) rotateX(' + (-py * 8).toFixed(2) + 'deg)';
          if (inner) inner.style.transform = 'translate(' + (px * -18).toFixed(1) + 'px,' + (py * -18).toFixed(1) + 'px) scale(1.1)';
        });
        el.addEventListener('mouseleave', function () { el.style.transform = ''; if (inner) inner.style.transform = ''; });
      });
      q('[data-follow]').forEach(function (el) {
        if (el._mfol) return; el._mfol = 1;
        var box = el.querySelector('.follow-img');
        if (!box) return;
        var o = { el: el, box: box, inner: box.firstElementChild, x: 0, y: 0, tx: 0, ty: 0, rot: 0 };
        lists.follow.push(o);
        el.addEventListener('mouseenter', function (e) { o.x = o.tx = e.clientX; o.y = o.ty = e.clientY; box.classList.add('show'); });
        el.addEventListener('mouseleave', function () { box.classList.remove('show'); });
        el.addEventListener('mousemove', function (e) { o.tx = e.clientX; o.ty = e.clientY; });
      });
    }
  }

  function setupCursor() {
    var c = document.querySelector('.cursor');
    if (!c || !fine || reduce) return;
    var label = c.querySelector('.cursor-label');
    document.addEventListener('mousemove', function (e) {
      state.mx = e.clientX; state.my = e.clientY;
      if (!c.classList.contains('show')) { state.cx = e.clientX; state.cy = e.clientY; c.classList.add('show'); }
      var t = e.target && e.target.closest ? e.target.closest('[data-cursor],a,button,input,select,textarea,label') : null;
      if (t && t.hasAttribute('data-cursor')) { c.classList.add('big'); c.classList.remove('link'); if (label) label.textContent = t.getAttribute('data-cursor'); }
      else if (t) { c.classList.add('link'); c.classList.remove('big'); }
      else { c.classList.remove('big', 'link'); }
    }, { passive: true });
    document.addEventListener('mouseleave', function () { c.classList.remove('show'); });
    lists.cursor = c;
  }

  function setupHeader() {
    var h = document.querySelector('.hdr');
    if (!h) return;
    lists.hdr = h;
  }

  function onScrollFrame() {
    var y = window.scrollY || document.documentElement.scrollTop;
    state.vel = lerp(state.vel, y - state.lastY, 0.18);
    state.lastY = y;
    var H = vh();
    var d = document.documentElement;
    var bar = document.querySelector('.progress');
    if (bar) bar.style.transform = 'scaleX(' + clamp(y / ((d.scrollHeight - d.clientHeight) || 1), 0, 1) + ')';
    if (lists.hdr) {
      lists.hdr.classList.toggle('solid', y > 40);
      if (y > 400 && state.vel > 1.2) lists.hdr.classList.add('hide');
      else if (state.vel < -1.2 || y < 400) lists.hdr.classList.remove('hide');
    }
    if (reduce) return;

    lists.par.forEach(function (o) {
      var r = o.el.getBoundingClientRect();
      if (r.bottom < -50 || r.top > H + 50 || !o.img) return;
      var c = (r.top + r.height / 2 - H / 2) / H;
      o.img.style.transform = 'translate3d(0,' + (c * -o.amt).toFixed(2) + '%,0) scale(' + (1 + o.amt / 50).toFixed(3) + ')';
    });

    lists.scale.forEach(function (o) {
      if (!o.media) return;
      var p = progressOf(o.el, H, H * 0.1);
      var e = 1 - Math.pow(1 - p, 3);
      var ix = lerp(22, 0, e), iy = lerp(14, 0, e), rad = lerp(18, 0, e);
      o.media.style.clipPath = 'inset(' + iy.toFixed(2) + '% ' + ix.toFixed(2) + '% ' + iy.toFixed(2) + '% ' + ix.toFixed(2) + '% round ' + rad.toFixed(1) + 'px)';
      if (o.img) o.img.style.transform = 'scale(' + lerp(1.35, 1, e).toFixed(3) + ')';
      o.cap.forEach(function (c) { c.style.opacity = e.toFixed(3); c.style.transform = 'translateY(' + lerp(40, 0, e).toFixed(1) + 'px)'; });
    });

    lists.scrub.forEach(function (o) {
      var p = progressOf(o.el, H * 0.85, H * 0.25 - o.el.getBoundingClientRect().height);
      var n = Math.round(p * o.words.length * 1.05);
      o.words.forEach(function (w, i) { w.classList.toggle('lit', i < n); });
    });

    lists.hs.forEach(function (o) {
      if (!o.track || !o.sticky) return;
      var pinned = realViewport && window.innerWidth > 900;
      if (pinned !== o.pinned) {
        o.pinned = pinned;
        o.el.classList.toggle('hs-pinned', pinned);
        if (!pinned) { o.el.style.height = ''; o.track.style.transform = ''; o.sticky.style.height = ''; }
      }
      if (!pinned) return;
      var dist = Math.max(0, o.track.scrollWidth - o.sticky.clientWidth);
      o.sticky.style.height = H + 'px';
      o.el.style.height = (H + dist) + 'px';
      var r = o.el.getBoundingClientRect();
      var p = clamp(-r.top / (dist || 1), 0, 1);
      o.track.style.transform = 'translate3d(' + (-p * dist).toFixed(1) + 'px,0,0)';
      if (o.bar) o.bar.style.transform = 'scaleX(' + p.toFixed(3) + ')';
    });

    lists.draw.forEach(function (o) {
      var p = progressOf(o.el, H * 0.9, H * 0.3 - o.el.getBoundingClientRect().height);
      o.paths.forEach(function (path) { if (path._L) path.style.strokeDashoffset = (path._L * (1 - p)).toFixed(1); });
    });

    var sk = clamp(state.vel * 0.12, -5, 5);
    lists.skew.forEach(function (o) { o.el.style.transform = 'skewY(' + sk.toFixed(2) + 'deg)'; });

    lists.counter.forEach(function (o) {
      if (o.done) return;
      var r = o.el.getBoundingClientRect();
      if (r.top < H * 0.9) {
        o.done = true; var t0 = performance.now();
        (function step(t) { var k = clamp((t - t0) / 1600, 0, 1); k = 1 - Math.pow(1 - k, 4); o.el.textContent = Math.round(o.to * k); if (k < 1) requestAnimationFrame(step); })(t0);
      }
    });
  }

  function tick() {
    onScrollFrame();
    if (!reduce) {
      lists.marquee.forEach(function (o) {
        if (!o.track) return;
        var half = o.track.scrollWidth / 2 || 1;
        var speed = 0.9 + Math.abs(state.vel) * 0.35;
        var dir = state.vel < -0.5 ? -o.dir : o.dir;
        o.x += dir * speed;
        if (o.x <= -half) o.x += half;
        if (o.x > 0) o.x -= half;
        o.track.style.transform = 'translate3d(' + o.x.toFixed(1) + 'px,0,0)';
      });
      lists.follow.forEach(function (o) {
        o.x = lerp(o.x, o.tx, 0.14); o.y = lerp(o.y, o.ty, 0.14);
        var rot = clamp((o.tx - o.x) * 0.06, -12, 12);
        o.rot = lerp(o.rot, rot, 0.2);
        o.box.style.left = o.x.toFixed(1) + 'px'; o.box.style.top = o.y.toFixed(1) + 'px';
        if (o.inner) o.inner.style.transform = 'rotate(' + o.rot.toFixed(2) + 'deg)';
      });
      if (lists.cursor) {
        state.cx = lerp(state.cx, state.mx, 0.2); state.cy = lerp(state.cy, state.my, 0.2);
        lists.cursor.style.transform = 'translate3d(' + state.cx.toFixed(1) + 'px,' + state.cy.toFixed(1) + 'px,0)';
      }
    }
    requestAnimationFrame(tick);
  }

  function boot() {
    var root = document.querySelector('[data-site]');
    if (!root) { setTimeout(boot, 60); return; }
    if (!reduce && realViewport && 'IntersectionObserver' in window) {
      document.documentElement.classList.add('m-on');
      io = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
      }, { threshold: 0.14, rootMargin: '0px 0px -7% 0px' });
    }
    bind(document);
    /* Gentle exit when moving to another page; navigation itself is never blocked. */
    if (!reduce && !window.__anLeave) {
      window.__anLeave = 1;
      document.addEventListener('click', function (e) {
        var a = e.target && e.target.closest ? e.target.closest('a[href$=".html"]') : null;
        if (!a || e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button || a.target === '_blank') return;
        if (a.origin !== location.origin) return;
        if (a.pathname === location.pathname) return;
        e.preventDefault();
        var html = document.documentElement;
        html.classList.add('leaving');
        var go = a.href;
        setTimeout(function () { location.href = go; }, 320);
      }, true);
      // Coming back with the browser's Back button restores the page as it was left: show it again.
      window.addEventListener('pageshow', function () { document.documentElement.classList.remove('leaving'); });
    }
    setupCursor();
    setupHeader();
    var pending = false;
    new MutationObserver(function () {
      if (pending) return; pending = true;
      requestAnimationFrame(function () { pending = false; bind(document); if (!lists.cursor) setupCursor(); if (!lists.hdr) setupHeader(); });
    }).observe(document.body, { childList: true, subtree: true });
    requestAnimationFrame(tick);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();
