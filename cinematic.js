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

  // ---------- Before / after in the hero card (drag the line) ----------
  var figLink = document.querySelector('a.hero-fig');
  if (figLink) {
    var card = document.createElement('div');
    card.className = 'hero-fig ba';
    var after = figLink.querySelector('svg');
    var hint = figLink.querySelector('.hint');
    var before = document.createElement('div');
    before.className = 'ba-before'; before.setAttribute('aria-hidden', 'true');
    var painSvg = after.cloneNode(true);
    painSvg.querySelectorAll('.hf-pt').forEach(function (g) { g.classList.add('live'); });
    // extra sore spots on the "before" body: lower back and knee
    painSvg.insertAdjacentHTML('beforeend', '<g class="hf-pt live"><circle class="halo" cx="100" cy="190" r="8"/><circle class="dot" cx="100" cy="190" r="5"/></g><g class="hf-pt live"><circle class="halo" cx="60" cy="110" r="8"/><circle class="dot" cx="60" cy="110" r="5"/></g>');
    var inner = document.createElement('div'); inner.className = 'ba-inner';
    inner.appendChild(painSvg); before.appendChild(inner);
    after.querySelectorAll('.hf-pt').forEach(function (g) { g.classList.remove('live'); }); // after treatment: no sore spot left
    var hintLink = document.createElement('a');
    hintLink.className = 'hint'; hintLink.href = '#zones';
    hintLink.setAttribute('data-t', hint.getAttribute('data-t')); hintLink.textContent = hint.textContent;
    card.appendChild(after);
    card.appendChild(before);
    card.insertAdjacentHTML('beforeend', '<button type="button" class="ba-tag" data-go="100" data-t="Abans|Antes">Abans</button>' +
      '<button type="button" class="ba-tag ba-tag-r" data-go="0" data-t="Després|Después">Després</button><span class="ba-line" aria-hidden="true"><i></i></span>' +
      '<input class="ba-range" type="range" min="0" max="100" value="50" data-t-aria="Compara el cos abans i després del tractament|Compara el cuerpo antes y después del tratamiento" aria-label="Compara el cos abans i després del tractament">');
    card.appendChild(hintLink);
    figLink.parentNode.replaceChild(card, figLink);
    var range = card.querySelector('.ba-range');
    // Compositor-only wipe: the "before" window and its content slide in opposite directions,
    // so nothing is repainted while dragging (clip-path repainted the whole card on every frame)
    var line = card.querySelector('.ba-line'), w = card.clientWidth, lastV = 50;
    var setX = function (v) {
      lastV = v; var px = v / 100 * w;
      before.style.transform = 'translate3d(' + (px - w) + 'px,0,0)';
      inner.style.transform = 'translate3d(' + (w - px) + 'px,0,0)';
      line.style.transform = 'translate3d(' + px + 'px,0,0)';
    };
    window.addEventListener('resize', function () { w = card.clientWidth; setX(lastV); });
    card._setX = setX;
    range.addEventListener('input', function () { card.dataset.touched = '1'; setX(range.value); });
    setX(50);
    // The line follows the finger or mouse from anywhere on the card (the range stays for keyboards)
    var drag = null, raf = 0, nextX = 50;
    var moveTo = function (clientX) {
      var r = card.getBoundingClientRect();
      nextX = Math.max(0, Math.min(100, (clientX - r.left) / r.width * 100));
      if (!raf) raf = requestAnimationFrame(function () { raf = 0; setX(nextX); range.value = nextX; });
    };
    // "Abans" shows the whole before-body, "Després" the whole after-body, with a short glide
    var cur = 50;
    var glide = function (to) {
      var from = parseFloat(range.value) || 50, t0 = performance.now(), dur = reduce ? 1 : 450;
      card.dataset.touched = '1';
      (function step(t) {
        var k = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - k, 3);
        cur = from + (to - from) * e; setX(cur); range.value = cur;
        if (k < 1) requestAnimationFrame(step);
      })(t0);
    };
    card.querySelectorAll('.ba-tag').forEach(function (b) { b.addEventListener('click', function () { glide(+b.dataset.go); }); });
    card.addEventListener('pointerdown', function (e) {
      if (e.target.closest('.hint, .ba-tag')) return;
      drag = { x: e.clientX, y: e.clientY, on: false, id: e.pointerId };
    });
    card.addEventListener('pointermove', function (e) {
      if (!drag) return;
      var dx = e.clientX - drag.x, dy = e.clientY - drag.y;
      if (!drag.on) {
        if (Math.abs(dy) > 8 && Math.abs(dy) > Math.abs(dx)) { drag = null; return; } // vertical: the page scrolls
        if (Math.abs(dx) < 4) return;
        drag.on = true; card.dataset.touched = '1'; card.setPointerCapture(drag.id); card.classList.add('dragging');
      }
      moveTo(e.clientX);
    });
    var endDrag = function () { drag = null; card.classList.remove('dragging'); };
    card.addEventListener('pointerup', endDrag);
    card.addEventListener('pointercancel', endDrag);
  }

  // ---------- Exploded view: the body in layers (posture, muscle, joints) ----------
  var treatSec = document.getElementById('tractaments');
  if (treatSec && !document.getElementById('capes')) {
    var OUT = '<g class="xp-outline"><use href="#fg-half"/><use href="#fg-half" transform="translate(200 0) scale(-1 1)"/><ellipse cx="100" cy="36" rx="19.5" ry="23.5"/></g>';
    var MUS = 'M136 82 C150 84 156 98 152 116 M102 88 C116 86 132 92 134 104 C126 114 110 116 102 112 M100 122 H108 M100 140 H109 M100 158 H109 M100 176 H108 ' +
      'M114 124 C120 150 120 176 112 196 M146 118 C156 132 158 150 154 168 M158 184 C164 204 166 222 166 240 M110 262 C118 280 124 300 122 320 M126 258 C132 280 132 300 128 320 M118 340 C126 356 126 380 120 404';
    var SKL = 'M100 80 Q120 76 138 84 M100 94 C122 94 130 112 124 138 M100 108 C118 108 124 122 120 140 M80 222 C86 244 100 246 100 246 M80 222 Q90 214 100 216 ' +
      'M146 96 L156 172 M157 182 L166 244 M114 250 L123 322 M123 332 L121 420';
    var JOINTS = [[146, 96], [157, 177], [114, 247], [123, 327], [121, 424]];
    var jointsSvg = JOINTS.map(function (p) { return '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="3.2"/><circle cx="' + (200 - p[0]) + '" cy="' + p[1] + '" r="3.2"/>'; }).join('');
    var sec = document.createElement('section');
    sec.className = 'xp'; sec.id = 'capes';
    sec.innerHTML =
      '<div class="wide"><div class="tile xp-tile">' +
        '<div class="xp-text">' +
          '<h2 data-t="Busquem on neix el dolor.|Buscamos dónde nace el dolor.">Busquem on neix el dolor.</h2>' +
          '<p data-t="No només on fa mal. Per això en Juanjo mira el cos per capes, i tria la tècnica segons la capa on hi ha el problema.|No solo dónde duele. Por eso Juanjo mira el cuerpo por capas, y elige la técnica según la capa donde está el problema.">No només on fa mal. Per això en Juanjo mira el cos per capes, i tria la tècnica segons la capa on hi ha el problema.</p>' +
          '<ol class="xp-list">' +
            '<li data-l="0"><b data-t="Postura|Postura">Postura</b><span data-t="Com et mous i com et sostens. Osteopatia i ioga.|Cómo te mueves y cómo te sostienes. Osteopatía y yoga.">Com et mous i com et sostens. Osteopatia i ioga.</span></li>' +
            '<li data-l="1"><b data-t="Músculs i fàscia|Músculos y fascia">Músculs i fàscia</b><span data-t="Contractures, tensió i punts de càrrega. Fisioteràpia, hijama i acupuntura.|Contracturas, tensión y puntos de carga. Fisioterapia, hijama y acupuntura.">Contractures, tensió i punts de càrrega. Fisioteràpia, hijama i acupuntura.</span></li>' +
            '<li data-l="2"><b data-t="Articulacions i columna|Articulaciones y columna">Articulacions i columna</b><span data-t="Mobilitat, lesions i recuperació. Rehabilitació i osteopatia.|Movilidad, lesiones y recuperación. Rehabilitación y osteopatía.">Mobilitat, lesions i recuperació. Rehabilitació i osteopatia.</span></li>' +
          '</ol>' +
          '<p class="xp-desc" aria-live="polite"></p>' +
        '</div>' +
        '<div class="xp-stage" aria-hidden="true"><div class="xp-spin"><div class="xp-scene">' +
          '<div class="xp-layer" data-l="2"><svg viewBox="0 0 200 470">' + OUT + '<g class="xp-bone"><ellipse cx="100" cy="34" rx="13" ry="16"/><path d="M100 60 V238" stroke-dasharray="3 4"/><path d="' + SKL + '"/><path d="' + SKL + '" transform="translate(200 0) scale(-1 1)"/></g><g class="xp-joint">' + jointsSvg + '</g></svg></div>' +
          '<div class="xp-layer" data-l="1"><svg viewBox="0 0 200 470">' + OUT + '<g class="xp-muscle"><path d="' + MUS + '"/><path d="' + MUS + '" transform="translate(200 0) scale(-1 1)"/></g></svg></div>' +
          '<div class="xp-layer" data-l="0"><svg viewBox="0 0 200 470"><g class="xp-skin"><use href="#fg-half" fill="url(#fg-side)"/><use href="#fg-half" fill="url(#fg-side)" transform="translate(200 0) scale(-1 1)"/><ellipse cx="100" cy="36" rx="19.5" ry="23.5" fill="url(#fg-head)"/></g></svg></div>' +
        '</div></div></div>' +
      '</div></div>';
    treatSec.parentNode.insertBefore(sec, treatSec);
    sec.classList.add('static');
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

  // Pinned versions + Subresource Integrity: if the CDN file ever changes, the browser refuses to run it
  var SRI = {
    'https://cdn.jsdelivr.net/npm/gsap@3.13.0/dist/gsap.min.js': 'sha256-lsAbgfRKMpDitFMvVeLJU0sq3EMnOhnzdWsstB8P0LY=',
    'https://cdn.jsdelivr.net/npm/gsap@3.13.0/dist/ScrollTrigger.min.js': 'sha256-MIIZOQ5eO4TNoMSB5wyqmCCIOuEL2kTm6aFJqBqsSz8=',
    'https://cdn.jsdelivr.net/npm/lenis@1.3.11/dist/lenis.min.js': 'sha256-gEBHwdk5lzaYO7ONWoQflv63Q/RqUJCiUu3iyhv+Hxk='
  };
  function load(src) {
    return new Promise(function (ok, ko) {
      var s = document.createElement('script'); s.src = src;
      if (SRI[src]) { s.integrity = SRI[src]; s.crossOrigin = 'anonymous'; }
      s.referrerPolicy = 'no-referrer'; s.onload = ok; s.onerror = ko; document.head.appendChild(s);
    });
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

    // ---------- Hero card: 3D tilt toward the pointer, figures float on a deeper plane ----------
    if (fine && fig) {
      gsap.set(fig, { transformPerspective: 1000 });
      var rxTo = gsap.quickTo(fig, 'rotationX', { duration: 0.7 }), ryTo = gsap.quickTo(fig, 'rotationY', { duration: 0.7 });
      var svgs = fig.querySelectorAll('svg');
      var sxTo = gsap.quickTo(svgs, 'x', { duration: 0.9 }), syTo = gsap.quickTo(svgs, 'y', { duration: 0.9 });
      fig.addEventListener('pointermove', function (e) {
        var r = fig.getBoundingClientRect(), nx = (e.clientX - r.left) / r.width - 0.5, ny = (e.clientY - r.top) / r.height - 0.5;
        ryTo(nx * 7); rxTo(-ny * 6); sxTo(nx * 14); syTo(ny * 10);
      });
      fig.addEventListener('pointerleave', function () { rxTo(0); ryTo(0); sxTo(0); syTo(0); });
    }

    // ---------- Before / after: a one-time nudge shows the line can be dragged ----------
    var ba = document.querySelector('.hero-fig.ba');
    if (ba) {
      var baR = ba.querySelector('.ba-range'), o = { v: 50 };
      gsap.to(o, { v: 72, duration: 0.7, delay: 1.6, ease: 'power2.inOut', yoyo: true, repeat: 1,
        onUpdate: function () { if (document.activeElement !== baR && !ba.dataset.touched) { baR.value = o.v; ba._setX(o.v); } } });
    }

    // ---------- Exploded view: layers separate in depth as you scroll ----------
    var xp = document.getElementById('capes');
    if (xp) {
      xp.classList.remove('static');
      var scene = xp.querySelector('.xp-scene'), layers = xp.querySelectorAll('.xp-layer'), items = xp.querySelectorAll('.xp-list li');
      // One layer at a time: the active one is lit, the other two almost vanish
      var current = -1, lockP = null, lastP = 0;
      var setActive = function (p, manual) {
        // After a tap, keep the chosen layer until the visitor really scrolls on
        var isManual = typeof manual === 'number';
        if (!isManual) { lastP = p; if (lockP !== null) { if (Math.abs(p - lockP) < 0.2) return; lockP = null; } }
        var k = isManual ? manual : p < 0.34 ? 0 : p < 0.67 ? 1 : 2;
        if (k === current) return; current = k;
        items.forEach(function (li, i) { li.classList.toggle('on', i === k); });
        var desc = xp.querySelector('.xp-desc'); if (desc) desc.textContent = items[k].querySelector('span').textContent;
        layers.forEach(function (ly) { gsap.to(ly, { autoAlpha: +ly.dataset.l === k ? 1 : 0.07, duration: 0.45, overwrite: 'auto' }); });
      };
      setActive(0);

      // Tap a layer in the list to show it
      items.forEach(function (li, i) {
        li.addEventListener('click', function () { lockP = lastP; current = -1; setActive(0, i); });
      });

      // Grab the body and turn it in 3D: it follows the mouse or finger, then keeps a little momentum
      var spin = xp.querySelector('.xp-spin'), rot = 0, tilt = 0, grab = null;
      var rotTo = gsap.quickTo(spin, 'rotationY', { duration: 0.5, ease: 'power3.out' });
      var tiltTo = gsap.quickTo(spin, 'rotationX', { duration: 0.5, ease: 'power3.out' });
      spin.addEventListener('pointerdown', function (e) {
        grab = { x: e.clientX, y: e.clientY, r: rot, t: tilt, last: e.clientX, v: 0, on: false, id: e.pointerId };
      });
      spin.addEventListener('pointermove', function (e) {
        if (!grab) return;
        var dx = e.clientX - grab.x, dy = e.clientY - grab.y;
        if (!grab.on) {
          if (Math.abs(dy) > 10 && Math.abs(dy) > Math.abs(dx)) { grab = null; return; } // vertical swipe: let the page scroll
          if (Math.abs(dx) < 6) return;
          grab.on = true; spin.setPointerCapture(grab.id); spin.classList.add('grabbing');
        }
        grab.v = e.clientX - grab.last; grab.last = e.clientX;
        rot = grab.r + dx * 0.6; tilt = Math.max(-18, Math.min(18, grab.t - dy * 0.2));
        rotTo(rot); tiltTo(tilt);
      });
      var release = function () {
        if (!grab) return;
        if (grab.on) { rot += grab.v * 4; rotTo(rot); tilt = 0; tiltTo(0); spin.classList.remove('grabbing'); }
        grab = null;
      };
      spin.addEventListener('pointerup', release);
      spin.addEventListener('pointercancel', release);
      mm.add('(min-width: 861px)', function () { build(150, true); });
      mm.add('(max-width: 860px)', function () { build(80, false); });
      function build(depth, pin) {
        var tile = xp.querySelector('.xp-tile');
        var t = gsap.timeline({ scrollTrigger: { trigger: tile, start: pin ? 'center center' : 'top 70%', end: pin ? '+=110%' : 'bottom 35%', scrub: 1.1, pin: pin, anticipatePin: 1,
          onUpdate: function (s) { setActive(s.progress); } } });
        t.fromTo(scene, { rotationY: 0, rotationX: 0 }, { rotationY: -40, rotationX: 8, ease: 'none' }, 0)
         .fromTo(layers[2], { z: 0 }, { z: -depth, ease: 'none' }, 0)
         .fromTo(layers[1], { z: 0 }, { z: 0, ease: 'none' }, 0)
         .fromTo(layers[0], { z: 0 }, { z: depth, ease: 'none' }, 0);
        return function () { gsap.set([scene, layers], { clearProps: 'all' }); };
      }
    }

    // ---------- Magnet on the primary buttons ----------
    if (fine) $$('.pill.big').forEach(function (b) {
      var bx = gsap.quickTo(b, 'x', { duration: 0.45 }), by = gsap.quickTo(b, 'y', { duration: 0.45 });
      b.addEventListener('pointermove', function (e) { var r = b.getBoundingClientRect(); bx((e.clientX - r.left - r.width / 2) * 0.22); by((e.clientY - r.top - r.height / 2) * 0.22); });
      b.addEventListener('pointerleave', function () { bx(0); by(0); });
    });

    wirePreview(gsap);
    particles();
    // Pins were created out of page order: sort them so each start accounts for the pins above it
    ST.sort(); ST.refresh();
    window.addEventListener('load', function () { ST.refresh(); });
    // After a language switch: re-split the hero words and translate aria labels
    var setLang0 = window.setLang;
    window.setLang = function (l) {
      setLang0(l);
      var h = document.querySelector('.hero h1'); if (h) blurWords(h, true);
      $$('[data-t-aria]').forEach(function (el) { var p = el.getAttribute('data-t-aria').split('|'); el.setAttribute('aria-label', l === 'es' ? p[1] : p[0]); });
      ST.refresh();
    };
  }

  // Blur Text (React Bits idea): split into words that rise and come into focus
  function blurWords(el, force) {
    if (el.dataset.split === '1' && !force) return;
    var text = el.textContent.trim();
    el.setAttribute('aria-label', text);
    el.innerHTML = '';
    var words = text.split(/\s+/);
    words.forEach(function (w, i) {
      var s = document.createElement('span'); s.className = 'bw'; s.setAttribute('aria-hidden', 'true'); s.textContent = w;
      s.style.display = 'inline-block';
      el.appendChild(s); if (i < words.length - 1) el.appendChild(document.createTextNode(' '));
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
