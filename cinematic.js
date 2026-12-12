/* Esferal v6: cinematic layer (GSAP + ScrollTrigger + Lenis), loaded only with ?cine.
   Ports a few library ideas to vanilla JS: Blur Text and Magnet (React Bits), Spotlight card
   (Aceternity / React Bits), canvas particles (Inspira UI). Content never depends on it. */
(function () {
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var POS = { cap: [100, 34], espatlla: [143, 92], colze: [160, 180], pelvis: [100, 228], genoll: [121, 328], turmell: [121, 424],
    coll: [100, 68], dorsal: [100, 112], lumbar: [100, 190], maluc: [76, 240], estres: [100, 30] };

  // ---------- Static structure (works with or without motion) ----------
  var hero = document.querySelector('.hero');
  if (hero && !hero.querySelector('.wordmark')) {
    var wm = document.createElement('div');
    wm.className = 'wordmark'; wm.setAttribute('aria-hidden', 'true');
    'ESFERAL'.split('').forEach(function (c) { var s = document.createElement('span'); s.textContent = c; wm.appendChild(s); });
    hero.appendChild(wm);
  }

  // Spotlight cards: a soft light follows the pointer inside the card
  if (fine) $$('.review .others p, .builder, .steps li, .zones .plus').forEach(function (el) {
    el.classList.add('spot');
    el.addEventListener('pointermove', function (e) {
      var r = el.getBoundingClientRect();
      el.style.setProperty('--mx', (e.clientX - r.left) + 'px');
      el.style.setProperty('--my', (e.clientY - r.top) + 'px');
    });
  });

  // Treatment index: floating preview with the zones it treats lit on the body
  var preview = null;
  if (fine && window.innerWidth > 860) {
    preview = document.createElement('div');
    preview.className = 'treat-preview'; preview.setAttribute('aria-hidden', 'true');
    preview.innerHTML = '<svg viewBox="0 0 200 470"><g filter="url(#fg-soft)"><use class="body" href="#fg-half" fill="url(#fg-side)"/>' +
      '<use class="body" href="#fg-half" fill="url(#fg-side)" transform="translate(200 0) scale(-1 1)"/>' +
      '<ellipse class="body" cx="100" cy="36" rx="19.5" ry="23.5" fill="url(#fg-head)"/></g><g class="tp-dots"></g></svg><p></p>';
    document.body.appendChild(preview);
  }

  function load(src) {
    return new Promise(function (ok, ko) { var s = document.createElement('script'); s.src = src; s.onload = ok; s.onerror = ko; document.head.appendChild(s); });
  }

  if (reduce) { wirePreview(null); return; }
  document.documentElement.classList.add('has-motion');
  // Safety: never leave content hidden if the CDN fails
  var bail = setTimeout(function () { document.documentElement.classList.remove('has-motion'); }, 2500);

  load('https://cdn.jsdelivr.net/npm/gsap@3.13.0/dist/gsap.min.js')
    .then(function () { return load('https://cdn.jsdelivr.net/npm/gsap@3.13.0/dist/ScrollTrigger.min.js'); })
    .then(function () { return load('https://cdn.jsdelivr.net/npm/lenis@1.3.11/dist/lenis.min.js'); })
    .then(function () { clearTimeout(bail); run(); })
    .catch(function () { clearTimeout(bail); document.documentElement.classList.remove('has-motion'); wirePreview(null); });

  function run() {
    var gsap = window.gsap, ST = window.ScrollTrigger;
    gsap.registerPlugin(ST);
    gsap.defaults({ ease: 'power3.out', duration: 0.85 });

    // Lenis smooth scroll, driven by the GSAP ticker so ScrollTrigger stays in sync
    var lenis = new window.Lenis({ lerp: 0.09, smoothWheel: true, wheelMultiplier: 0.9, anchors: { offset: -100 } });
    lenis.on('scroll', ST.update);
    gsap.ticker.add(function (t) { lenis.raf(t * 1000); });
    gsap.ticker.lagSmoothing(0);
    window.lenis = lenis;
    window.goZone = function (id) { window.esferal.pick(id); lenis.scrollTo('#detail', { offset: -100, duration: 1.1 }); };

    // ---------- Hero: media first, words second, copy third, CTA last ----------
    var tl = gsap.timeline({ delay: 0.1 });
    var fig = document.querySelector('.hero-fig');
    if (fig) tl.fromTo(fig, { clipPath: 'inset(100% 0 0 0 round 28px)' }, { clipPath: 'inset(0% 0 0 0 round 28px)', duration: 1.2, ease: 'power4.out' }, 0)
      .fromTo(fig.querySelector('svg'), { scale: 1.12 }, { scale: 1, duration: 1.6, ease: 'power3.out', clearProps: 'scale' }, 0);
    var h1 = document.querySelector('.hero h1');
    if (h1) {
      blurWords(h1);
      tl.fromTo(h1.querySelectorAll('.bw'), { yPercent: 60, autoAlpha: 0, filter: 'blur(10px)' }, { yPercent: 0, autoAlpha: 1, filter: 'blur(0px)', duration: 1, ease: 'power4.out', stagger: 0.07 }, 0.25);
    }
    tl.fromTo('.hero .sub', { y: 18, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.9 }, 0.55)
      .fromTo('.hero .actions, .hero .rating', { y: 14, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.8, stagger: 0.08 }, 0.7)
      .fromTo('.wordmark span', { yPercent: 100 }, { yPercent: 0, duration: 1.1, ease: 'power4.out', stagger: 0.045 }, 0.45);

    // Wordmark drifts slower than the page
    gsap.to('.wordmark', { yPercent: -18, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: 1.2 } });

    // ---------- Headings rise out of a mask ----------
    $$('.sec-title, .statement h2, .review blockquote').forEach(function (el) {
      el.classList.add('cine-rise');
      gsap.fromTo(el, { clipPath: 'inset(0 0 100% 0)', y: 40 }, { clipPath: 'inset(0 0 -20% 0)', y: 0, duration: 1.05, ease: 'power4.out',
        scrollTrigger: { trigger: el, start: 'top 86%', once: true } });
    });

    // ---------- Groups reveal in reading order ----------
    [['.closer .tile', null], ['.detail .tile', null], ['.steps', 'li'], ['.treat', ':scope > div'], ['.review .others', 'p'], ['.contact', ':scope > div']].forEach(function (g) {
      var box = document.querySelector(g[0]); if (!box) return;
      var items = g[1] ? box.querySelectorAll(g[1]) : [box];
      gsap.fromTo(items, { y: 36, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.95, ease: 'power4.out', stagger: 0.08,
        scrollTrigger: { trigger: box, start: 'top 84%', once: true } });
    });

    // ---------- Statement: pinned dusk scene, rings open as you scroll ----------
    var mm = gsap.matchMedia();
    mm.add('(min-width: 861px)', function () {
      var st = document.querySelector('.statement'); if (!st) return;
      var rings = st.querySelectorAll('.rings span');
      gsap.set(rings, { scale: 0.55 });
      gsap.timeline({ scrollTrigger: { trigger: st, start: 'top top', end: '+=70%', scrub: 1.1, pin: true, anticipatePin: 1 } })
        .to(rings, { scale: function (i) { return 1 + i * 0.12; }, ease: 'none', stagger: 0.04 }, 0)
        .fromTo(st.querySelector('p'), { autoAlpha: 0.25, y: 24 }, { autoAlpha: 1, y: 0, ease: 'none' }, 0);
    });

    // ---------- Hero figure answers the pointer (mouse parallax, barely visible) ----------
    if (fine && fig) {
      var svg = fig.querySelector('svg');
      var xTo = gsap.quickTo(svg, 'x', { duration: 0.8 }), yTo = gsap.quickTo(svg, 'y', { duration: 0.8 });
      fig.addEventListener('pointermove', function (e) { var r = fig.getBoundingClientRect(); xTo((e.clientX - r.left - r.width / 2) * 0.04); yTo((e.clientY - r.top - r.height / 2) * 0.04); });
      fig.addEventListener('pointerleave', function () { xTo(0); yTo(0); });
    }

    // ---------- Magnet on the primary buttons ----------
    if (fine) $$('.pill.big').forEach(function (b) {
      var bx = gsap.quickTo(b, 'x', { duration: 0.45 }), by = gsap.quickTo(b, 'y', { duration: 0.45 });
      b.addEventListener('pointermove', function (e) { var r = b.getBoundingClientRect(); bx((e.clientX - r.left - r.width / 2) * 0.22); by((e.clientY - r.top - r.height / 2) * 0.22); });
      b.addEventListener('pointerleave', function () { bx(0); by(0); });
    });

    wirePreview(gsap);
    particles();
    window.addEventListener('load', function () { ST.refresh(); });
    // Re-split the hero words after a language switch
    var setLang0 = window.setLang;
    window.setLang = function (l) { setLang0(l); var h = document.querySelector('.hero h1'); if (h) { blurWords(h, true); } ST.refresh(); };
  }

  // Blur Text (React Bits idea): split into words that rise and come into focus
  function blurWords(el, force) {
    if (el.dataset.split === '1' && !force) return;
    var text = el.textContent.trim();
    el.setAttribute('aria-label', text);
    el.innerHTML = '';
    text.split(/\s+/).forEach(function (w, i) {
      var s = document.createElement('span'); s.className = 'bw'; s.setAttribute('aria-hidden', 'true'); s.textContent = w;
      s.style.display = 'inline-block';
      el.appendChild(s); if (i < text.split(/\s+/).length - 1) el.appendChild(document.createTextNode(' '));
    });
    el.dataset.split = '1';
  }

  function wirePreview(gsap) {
    if (!preview) return;
    var dots = preview.querySelector('.tp-dots'), cap = preview.querySelector('p');
    var xTo = gsap ? gsap.quickTo(preview, 'x', { duration: 0.45 }) : null, yTo = gsap ? gsap.quickTo(preview, 'y', { duration: 0.45 }) : null;
    $$('.treat > div').forEach(function (row) {
      var ids = $$('.zchip', row).map(function (b) { var m = /goZone\('(\w+)'\)/.exec(b.getAttribute('onclick') || ''); return m ? m[1] : null; }).filter(Boolean);
      row.addEventListener('pointerenter', function (e) {
        // Start at the pointer, never at the top-left corner
        var sx = Math.min(e.clientX + 28, window.innerWidth - 240), sy = e.clientY - 140;
        if (gsap) gsap.set(preview, { x: sx, y: sy }); else preview.style.transform = 'translate(' + sx + 'px,' + sy + 'px)';
        if (xTo) { xTo(sx); yTo(sy); }
        dots.innerHTML = ids.map(function (id) { var p = POS[id]; return p ? '<g class="tp-dot"><circle class="halo" cx="' + p[0] + '" cy="' + p[1] + '" r="11"/><circle class="dot" cx="' + p[0] + '" cy="' + p[1] + '" r="6"/></g>' : ''; }).join('');
        cap.textContent = $$('.zchip', row).map(function (b) { return b.textContent; }).join(', ');
        if (gsap) gsap.to(preview, { autoAlpha: 1, scale: 1, duration: 0.4, overwrite: 'auto' }); else { preview.style.visibility = 'visible'; preview.style.opacity = 1; }
      });
      row.addEventListener('pointerleave', function () {
        if (gsap) gsap.to(preview, { autoAlpha: 0, scale: 0.94, duration: 0.3, overwrite: 'auto' }); else { preview.style.visibility = 'hidden'; preview.style.opacity = 0; }
      });
      row.addEventListener('pointermove', function (e) {
        var x = Math.min(e.clientX + 28, window.innerWidth - 240), y = e.clientY - 140;
        if (xTo) { xTo(x); yTo(y); } else { preview.style.transform = 'translate(' + x + 'px,' + y + 'px)'; }
      });
    });
    if (gsap) gsap.set(preview, { scale: 0.94 });
  }

  // Canvas particles (Inspira UI idea): slow motes of light rising in the dusk scene, only while visible
  function particles() {
    var st = document.querySelector('.statement'); if (!st || !('IntersectionObserver' in window)) return;
    var c = document.createElement('canvas'); c.setAttribute('aria-hidden', 'true');
    c.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;pointer-events:none;';
    st.insertBefore(c, st.firstChild);
    var ctx = c.getContext('2d'), dpr = Math.min(2, window.devicePixelRatio || 1), P = [], on = false, raf = 0;
    function size() { c.width = st.clientWidth * dpr; c.height = st.clientHeight * dpr; }
    size(); window.addEventListener('resize', size);
    var n = window.innerWidth < 861 ? 26 : 54;
    for (var i = 0; i < n; i++) P.push({ x: Math.random(), y: Math.random(), r: 0.6 + Math.random() * 1.8, v: 0.00012 + Math.random() * 0.00035, a: 0.15 + Math.random() * 0.5, w: Math.random() * 6.28 });
    function frame(t) {
      ctx.clearRect(0, 0, c.width, c.height);
      P.forEach(function (p) {
        p.y -= p.v; if (p.y < -0.02) { p.y = 1.02; p.x = Math.random(); }
        var x = (p.x + Math.sin(t / 3000 + p.w) * 0.01) * c.width, y = p.y * c.height;
        ctx.beginPath(); ctx.arc(x, y, p.r * dpr, 0, 6.283);
        ctx.fillStyle = 'rgba(255,226,210,' + (p.a * (0.6 + 0.4 * Math.sin(t / 900 + p.w))).toFixed(3) + ')'; ctx.fill();
      });
      if (on) raf = requestAnimationFrame(frame);
    }
    new IntersectionObserver(function (e) { on = e[0].isIntersecting; cancelAnimationFrame(raf); if (on) raf = requestAnimationFrame(frame); }).observe(st);
  }
})();
