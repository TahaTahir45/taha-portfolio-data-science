/* Taha Tahir — Portfolio interactions
   No external dependencies, no eval, no innerHTML: safe under a strict CSP. */
(function () {
  'use strict';

  var doc = document.documentElement;
  doc.classList.add('js');

  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  document.addEventListener('DOMContentLoaded', function () {
    initNav();
    initActiveLinks();
    initReveal();
    initTyping();
    initFilters();
    initCounters();
    initSpotlight();
    initCopy();
    initProgress();
    initCursorGlow();
    initTilt();
    initCanvas();
    var y = document.getElementById('year');
    if (y) y.textContent = String(new Date().getFullYear());
  });

  /* ---------- Scroll progress bar ---------- */
  function initProgress() {
    var bar = document.getElementById('scroll-progress');
    if (!bar) return;
    var ticking = false;
    function update() {
      var max = document.documentElement.scrollHeight - window.innerHeight;
      bar.style.transform = 'scaleX(' + (max > 0 ? Math.min(window.scrollY / max, 1) : 0) + ')';
      ticking = false;
    }
    update();
    window.addEventListener('scroll', function () {
      if (!ticking) { ticking = true; requestAnimationFrame(update); }
    }, { passive: true });
    window.addEventListener('resize', update);
  }

  /* ---------- Cursor glow (fine pointers only) ---------- */
  function initCursorGlow() {
    var glow = document.getElementById('cursor-glow');
    if (!glow || reduceMotion || !finePointer) return;
    var x = 0, y = 0, cx = 0, cy = 0, raf = null, started = false;
    function loop() {
      cx += (x - cx) * 0.14;
      cy += (y - cy) * 0.14;
      glow.style.transform = 'translate3d(' + cx.toFixed(1) + 'px,' + cy.toFixed(1) + 'px,0)';
      raf = (Math.abs(x - cx) > 0.5 || Math.abs(y - cy) > 0.5) ? requestAnimationFrame(loop) : null;
    }
    window.addEventListener('pointermove', function (e) {
      x = e.clientX; y = e.clientY;
      if (!started) { cx = x; cy = y; started = true; }
      if (!raf) raf = requestAnimationFrame(loop);
    }, { passive: true });
  }

  /* ---------- 3D tilt on cards (fine pointers only) ---------- */
  function initTilt() {
    if (reduceMotion || !finePointer) return;
    document.querySelectorAll('.project, .featured, .svc, .focus-grid .card, .skill-card').forEach(function (card) {
      var MAX = card.classList.contains('featured') ? 3 : 6;
      card.addEventListener('pointerenter', function () { card.style.transition = 'transform .12s ease-out, opacity .8s, border-color .35s, box-shadow .35s'; });
      card.addEventListener('pointermove', function (e) {
        var r = card.getBoundingClientRect();
        var px = (e.clientX - r.left) / r.width - 0.5;
        var py = (e.clientY - r.top) / r.height - 0.5;
        card.style.transform = 'perspective(900px) rotateX(' + (-py * MAX).toFixed(2) + 'deg) rotateY(' + (px * MAX).toFixed(2) + 'deg) translateY(-4px)';
      });
      card.addEventListener('pointerleave', function () {
        card.style.transition = 'transform .6s cubic-bezier(.2,.8,.2,1), opacity .8s, border-color .35s, box-shadow .35s';
        card.style.transform = '';
      });
    });
  }

  /* ---------- Header + mobile menu ---------- */
  function initNav() {
    var header = document.getElementById('site-header');
    var toggle = document.getElementById('nav-toggle');
    var menu = document.getElementById('nav-menu');
    if (!header || !toggle || !menu) return;

    var onScroll = function () { header.classList.toggle('is-scrolled', window.scrollY > 20); };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });

    function setOpen(open) {
      menu.classList.toggle('is-open', open);
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    }
    toggle.addEventListener('click', function () { setOpen(!menu.classList.contains('is-open')); });
    menu.addEventListener('click', function (e) { if (e.target.closest('a')) setOpen(false); });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && menu.classList.contains('is-open')) { setOpen(false); toggle.focus(); }
    });
    document.addEventListener('click', function (e) {
      if (menu.classList.contains('is-open') && !header.contains(e.target)) setOpen(false);
    });
    window.addEventListener('resize', function () { if (window.innerWidth > 920) setOpen(false); });
  }

  /* ---------- Highlight current section in nav ---------- */
  function initActiveLinks() {
    if (!('IntersectionObserver' in window)) return;
    var links = Array.prototype.slice.call(document.querySelectorAll('.nav-link'));
    var map = {};
    links.forEach(function (l) { map[l.getAttribute('href').slice(1)] = l; });
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        links.forEach(function (l) { l.classList.remove('is-active'); });
        var link = map[entry.target.id];
        if (link) link.classList.add('is-active');
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    document.querySelectorAll('main section[id]').forEach(function (s) { io.observe(s); });
  }

  /* ---------- Reveal on scroll ---------- */
  function initReveal() {
    var items = document.querySelectorAll('.reveal');
    if (reduceMotion || !('IntersectionObserver' in window)) {
      items.forEach(function (el) { el.classList.add('is-visible'); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          var el = entry.target;
          el.classList.add('is-visible');
          io.unobserve(el);
          // clear stagger so later hover transitions aren't delayed
          setTimeout(function () { el.style.transitionDelay = ''; }, 1000);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    items.forEach(function (el, i) {
      el.style.transitionDelay = ((i % 3) * 70) + 'ms';
      io.observe(el);
    });
  }

  /* ---------- Typing terminal line ---------- */
  function initTyping() {
    var el = document.getElementById('typed');
    if (!el) return;
    var lines = [
      'automating workflows with AI',
      'training machine learning models',
      'building LLM agents',
      'analysing data with Python',
      'shipping n8n automations'
    ];
    if (reduceMotion) { el.textContent = lines[0]; return; }
    var r = 0, c = lines[0].length, deleting = true;
    function tick() {
      var word = lines[r];
      c += deleting ? -1 : 1;
      el.textContent = word.slice(0, c);
      var delay = deleting ? 28 : 62;
      if (!deleting && c === word.length) { deleting = true; delay = 2000; }
      else if (deleting && c === 0) { deleting = false; r = (r + 1) % lines.length; delay = 300; }
      setTimeout(tick, delay);
    }
    setTimeout(tick, 2600);
  }

  /* ---------- Project filters ---------- */
  function initFilters() {
    var buttons = document.querySelectorAll('.filter');
    var cards = document.querySelectorAll('#project-grid .project');
    buttons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var f = btn.getAttribute('data-filter');
        buttons.forEach(function (b) {
          var on = b === btn;
          b.classList.toggle('is-active', on);
          b.setAttribute('aria-pressed', String(on));
        });
        cards.forEach(function (card) {
          var cats = (card.getAttribute('data-cat') || '').split(' ');
          var show = f === 'all' || cats.indexOf(f) !== -1;
          card.classList.toggle('is-hidden', !show);
          if (show) {
            card.classList.add('is-visible');
            card.classList.remove('pop');
            void card.offsetWidth; // restart animation
            card.classList.add('pop');
          }
        });
      });
    });
  }

  /* ---------- Animated stat counters ---------- */
  function initCounters() {
    var nums = document.querySelectorAll('[data-count]');
    if (reduceMotion || !nums.length) return;
    nums.forEach(function (el) {
      var target = parseInt(el.getAttribute('data-count'), 10);
      var suffix = el.getAttribute('data-suffix') || '';
      var start = null, dur = 1600;
      el.textContent = '0' + suffix;
      function step(ts) {
        if (!start) start = ts;
        var p = Math.min((ts - start) / dur, 1);
        var eased = 1 - Math.pow(1 - p, 3);
        el.textContent = Math.round(target * eased) + suffix;
        if (p < 1) requestAnimationFrame(step);
      }
      setTimeout(function () { requestAnimationFrame(step); }, 600);
    });
  }

  /* ---------- Cursor spotlight on cards ---------- */
  function initSpotlight() {
    if (!window.matchMedia('(hover: hover)').matches) return;
    document.querySelectorAll('.card').forEach(function (card) {
      card.addEventListener('pointermove', function (e) {
        var r = card.getBoundingClientRect();
        card.style.setProperty('--mx', (e.clientX - r.left) + 'px');
        card.style.setProperty('--my', (e.clientY - r.top) + 'px');
      });
    });
  }

  /* ---------- Copy email / phone ---------- */
  function initCopy() {
    var toast = document.getElementById('toast');
    var timer;
    function show(msg) {
      if (!toast) return;
      toast.textContent = msg;
      toast.classList.add('show');
      clearTimeout(timer);
      timer = setTimeout(function () { toast.classList.remove('show'); }, 2000);
    }
    document.querySelectorAll('[data-copy]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var text = btn.getAttribute('data-copy');
        var label = btn.getAttribute('data-copy-label') || 'Text';
        if (navigator.clipboard && window.isSecureContext) {
          navigator.clipboard.writeText(text).then(function () { show(label + ' copied to clipboard'); }, function () { show(text); });
        } else {
          show(text);
        }
      });
    });
  }

  /* ---------- Neural-network background with travelling data packets ---------- */
  function initCanvas() {
    var canvas = document.getElementById('bg-canvas');
    if (!canvas || !canvas.getContext) return;
    var ctx = canvas.getContext('2d');
    var w = 0, h = 0, dpr = 1, particles = [], packets = [], raf = null;
    var mouse = { x: -9999, y: -9999 };
    var LINK = 140, MAX_PACKETS = 14;

    function makeParticles() {
      var count = Math.round(Math.min(85, Math.max(24, (w * h) / 18000)));
      particles = [];
      packets = [];
      for (var i = 0; i < count; i++) {
        particles.push({
          x: Math.random() * w,
          y: Math.random() * h,
          vx: (Math.random() - 0.5) * 0.3,
          vy: (Math.random() - 0.5) * 0.3,
          r: Math.random() * 1.5 + 0.6,
          hue: Math.random() < 0.65 ? 0 : 1
        });
      }
    }

    function resize() {
      var newW = window.innerWidth, newH = window.innerHeight;
      var widthChanged = newW !== w;
      w = newW; h = newH;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      // avoid re-seeding on mobile address-bar height changes
      if (widthChanged || !particles.length) makeParticles();
    }

    function draw() {
      ctx.clearRect(0, 0, w, h);
      var i, j, p, q, dx, dy, d2, a;
      for (i = 0; i < particles.length; i++) {
        p = particles[i];
        if (!reduceMotion) {
          p.x += p.vx; p.y += p.vy;
          if (p.x < 0 || p.x > w) p.vx *= -1;
          if (p.y < 0 || p.y > h) p.vy *= -1;
          dx = p.x - mouse.x; dy = p.y - mouse.y; d2 = dx * dx + dy * dy;
          if (d2 < 14400) { var f = (1 - d2 / 14400) * 0.6; p.x += dx * f * 0.02; p.y += dy * f * 0.02; }
        }
        for (j = i + 1; j < particles.length; j++) {
          q = particles[j];
          dx = p.x - q.x; dy = p.y - q.y; d2 = dx * dx + dy * dy;
          if (d2 < LINK * LINK) {
            a = (1 - Math.sqrt(d2) / LINK) * 0.32;
            ctx.strokeStyle = 'rgba(61,139,255,' + a.toFixed(3) + ')';
            ctx.lineWidth = 0.8;
            ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(q.x, q.y); ctx.stroke();
            if (!reduceMotion && packets.length < MAX_PACKETS && Math.random() < 0.0009) {
              packets.push({ a: i, b: j, t: 0, s: 0.008 + Math.random() * 0.012 });
            }
          }
        }
        ctx.fillStyle = p.hue ? 'rgba(155,108,255,.8)' : 'rgba(42,245,192,.85)';
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2); ctx.fill();
      }

      // data packets travelling along links
      for (i = packets.length - 1; i >= 0; i--) {
        var k = packets[i];
        p = particles[k.a]; q = particles[k.b];
        k.t += k.s;
        dx = p.x - q.x; dy = p.y - q.y;
        if (k.t >= 1 || dx * dx + dy * dy > LINK * LINK * 1.2) { packets.splice(i, 1); continue; }
        var px = p.x + (q.x - p.x) * k.t, py = p.y + (q.y - p.y) * k.t;
        ctx.fillStyle = 'rgba(42,245,192,.35)';
        ctx.beginPath(); ctx.arc(px, py, 4, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = 'rgba(220,255,245,.95)';
        ctx.beginPath(); ctx.arc(px, py, 1.6, 0, Math.PI * 2); ctx.fill();
      }
      if (!reduceMotion) raf = requestAnimationFrame(draw);
    }

    function start() { if (!raf && !reduceMotion) raf = requestAnimationFrame(draw); }
    function stop() { if (raf) cancelAnimationFrame(raf); raf = null; }

    resize();
    draw();

    var resizeTimer;
    window.addEventListener('resize', function () {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(function () { resize(); if (reduceMotion) draw(); }, 150);
    });
    window.addEventListener('pointermove', function (e) { mouse.x = e.clientX; mouse.y = e.clientY; }, { passive: true });
    window.addEventListener('pointerleave', function () { mouse.x = mouse.y = -9999; });
    document.addEventListener('visibilitychange', function () { document.hidden ? stop() : start(); });
  }
})();
