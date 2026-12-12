/* Esferal demo: shared data and behaviour for every design variant.
   Each page only needs the IDs it uses; everything here checks before touching the DOM. */
(function () {
var ZONES = [
  { id: 'cap', side: 'front', x: 100, y: 34,
    ca: { n: 'Cap i mandíbula', t: 'Mal de cap, migranya i mandíbula', p: "Cefalees de tensió, migranyes o una mandíbula que es tensa de nit. Sovint l'origen és al coll i a l'estrès acumulat.", s: ['Mal de cap freqüent', 'Migranya', 'Serro les dents de nit', 'Em costa dormir'], k: 'Acupuntura, osteopatia', tip: 'Fes pauses de pantalla cada hora i deixa anar la mandíbula: llengua al paladar i dents separades.' },
    es: { n: 'Cabeza y mandíbula', t: 'Dolor de cabeza, migraña y mandíbula', p: 'Cefaleas tensionales, migrañas o una mandíbula que se tensa por la noche. A menudo el origen está en el cuello y en el estrés acumulado.', s: ['Dolor de cabeza frecuente', 'Migraña', 'Aprieto los dientes de noche', 'Me cuesta dormir'], k: 'Acupuntura, osteopatía', tip: 'Haz pausas de pantalla cada hora y suelta la mandíbula: lengua en el paladar y dientes separados.' } },
  { id: 'espatlla', side: 'front', x: 143, y: 92,
    ca: { n: 'Espatlla', t: 'Espatlla', p: "Si no pots aixecar el braç, et fa mal en vestir-te o et desperta de nit. És un dels problemes que més tractem i dels que més surten a les opinions.", s: ['No puc aixecar el braç', 'Em desperta de nit', 'Mal en vestir-me', 'Cruix o fa clic'], k: 'Fisioteràpia i rehabilitació, acupuntura, hijama', tip: 'No el deixis del tot quiet: fes moviments suaus de pèndol, sense forçar el dolor.' },
    es: { n: 'Hombro', t: 'Hombro', p: 'Si no puedes levantar el brazo, te duele al vestirte o te despierta por la noche. Es uno de los problemas que más tratamos y de los que más salen en las opiniones.', s: ['No puedo levantar el brazo', 'Me despierta por la noche', 'Dolor al vestirme', 'Cruje o hace clic'], k: 'Fisioterapia y rehabilitación, acupuntura, hijama', tip: 'No lo dejes del todo quieto: haz movimientos suaves de péndulo, sin forzar el dolor.' } },
  { id: 'colze', side: 'front', x: 160, y: 180,
    ca: { n: 'Colze i canell', t: 'Colze, canell i mà', p: 'Epicondilitis, tendinitis o formigueig a la mà per moltes hores de ratolí, mòbil o feina manual.', s: ['Mal en agafar coses', 'Formigueig a la mà', 'Mal en teclejar', 'Inflamació'], k: 'Fisioteràpia, acupuntura', tip: "Revisa l'alçada de la taula: el colze ha de quedar a 90 graus i el canell recte." },
    es: { n: 'Codo y muñeca', t: 'Codo, muñeca y mano', p: 'Epicondilitis, tendinitis u hormigueo en la mano por muchas horas de ratón, móvil o trabajo manual.', s: ['Dolor al coger cosas', 'Hormigueo en la mano', 'Dolor al teclear', 'Inflamación'], k: 'Fisioterapia, acupuntura', tip: 'Revisa la altura de la mesa: el codo debe quedar a 90 grados y la muñeca recta.' } },
  { id: 'pelvis', side: 'front', x: 100, y: 228,
    ca: { n: 'Sòl pelvià', t: 'Sòl pelvià i abdomen', p: "Pèrdues d'orina, diàstasi abdominal o recuperació després del part. Ho treballem amb hipopressius i exercici guiat.", s: ["Pèrdues d'orina", 'Diàstasi abdominal', 'Postpart', 'Pesadesa pèlvica'], k: 'Hipopressius, fisioteràpia', tip: "Quan aixequis pes, no aguantis l'aire: expulsa'l mentre fas la força." },
    es: { n: 'Suelo pélvico', t: 'Suelo pélvico y abdomen', p: 'Pérdidas de orina, diástasis abdominal o recuperación tras el parto. Lo trabajamos con hipopresivos y ejercicio guiado.', s: ['Pérdidas de orina', 'Diástasis abdominal', 'Posparto', 'Pesadez pélvica'], k: 'Hipopresivos, fisioterapia', tip: 'Cuando levantes peso, no aguantes el aire: suéltalo mientras haces la fuerza.' } },
  { id: 'genoll', side: 'front', x: 121, y: 328,
    ca: { n: 'Genoll', t: 'Genoll i lesions esportives', p: "Esquinços, tendinitis, condromalàcia o tornar a córrer després d'una lesió, amb un pla de recuperació per fases.", s: ['Mal en baixar escales', 'Inflamació', 'Lesió esportiva', 'Inestabilitat'], k: 'Fisioteràpia i rehabilitació, teràpia regenerativa', tip: "Si s'inflama, gel 15 minuts i la cama elevada. Si no aguanta el pes, fes-te'l mirar abans de tornar a córrer." },
    es: { n: 'Rodilla', t: 'Rodilla y lesiones deportivas', p: 'Esguinces, tendinitis, condromalacia o volver a correr tras una lesión, con un plan de recuperación por fases.', s: ['Dolor al bajar escaleras', 'Inflamación', 'Lesión deportiva', 'Inestabilidad'], k: 'Fisioterapia y rehabilitación, terapia regenerativa', tip: 'Si se inflama, hielo 15 minutos y la pierna elevada. Si no aguanta el peso, que te la miren antes de volver a correr.' } },
  { id: 'turmell', side: 'front', x: 121, y: 424,
    ca: { n: 'Turmell i peu', t: 'Turmell i peu', p: 'Esquinços que no acaben de curar, fascitis plantar o mal al taló en llevar-te.', s: ['Mal al taló al matí', 'Esquinç antic', 'Inflamació', 'Mal en caminar'], k: 'Fisioteràpia, teràpia regenerativa', tip: 'Fes rodar una pilota sota la planta del peu un parell de minuts abans de llevar-te.' },
    es: { n: 'Tobillo y pie', t: 'Tobillo y pie', p: 'Esguinces que no terminan de curar, fascitis plantar o dolor en el talón al levantarte.', s: ['Dolor en el talón por la mañana', 'Esguince antiguo', 'Inflamación', 'Dolor al caminar'], k: 'Fisioterapia, terapia regenerativa', tip: 'Haz rodar una pelota bajo la planta del pie un par de minutos antes de levantarte.' } },
  { id: 'coll', side: 'back', x: 100, y: 68,
    ca: { n: 'Coll', t: 'Coll i cervicals', p: "Rigidesa, contractures o aquell dolor que puja cap al cap després de moltes hores d'ordinador o de mòbil.", s: ['Rigidesa al matí', 'Mal que puja al cap', 'Formigueig al braç', 'Contractures'], k: 'Osteopatia, fisioteràpia, hijama', tip: "Puja la pantalla a l'altura dels ulls i fes girs suaus del coll cada hora." },
    es: { n: 'Cuello', t: 'Cuello y cervicales', p: 'Rigidez, contracturas o ese dolor que sube hacia la cabeza después de muchas horas de ordenador o de móvil.', s: ['Rigidez por la mañana', 'Dolor que sube a la cabeza', 'Hormigueo en el brazo', 'Contracturas'], k: 'Osteopatía, fisioterapia, hijama', tip: 'Sube la pantalla a la altura de los ojos y haz giros suaves del cuello cada hora.' } },
  { id: 'dorsal', side: 'back', x: 100, y: 112,
    ca: { n: 'Esquena alta', t: 'Esquena alta i dorsals', p: "Tensió entre les escàpules, sensació de càrrega o dolor en respirar fons, sovint per la postura i l'estrès.", s: ['Tensió entre escàpules', 'Mal en respirar fons', 'Càrrega a les espatlles', 'Postura encorbada'], k: 'Hijama, osteopatia, ioga', tip: 'Obre el pit: braços enrere amb les mans entrellaçades, 30 segons, unes quantes vegades al dia.' },
    es: { n: 'Espalda alta', t: 'Espalda alta y dorsales', p: 'Tensión entre las escápulas, sensación de carga o dolor al respirar hondo, a menudo por la postura y el estrés.', s: ['Tensión entre escápulas', 'Dolor al respirar hondo', 'Carga en los hombros', 'Postura encorvada'], k: 'Hijama, osteopatía, yoga', tip: 'Abre el pecho: brazos atrás con las manos entrelazadas, 30 segundos, varias veces al día.' } },
  { id: 'lumbar', side: 'back', x: 100, y: 190,
    ca: { n: 'Lumbars', t: 'Lumbars i ciàtica', p: 'Lumbàlgia, ciàtica o la tensió de passar el dia assegut. Busquem on neix el dolor, no només on fa mal.', s: ['Mal en aixecar-me', 'Baixa per la cama', 'Mal estant assegut', 'Bloqueig sobtat'], k: 'Osteopatia, fisioteràpia, hijama', tip: 'Caminar a ritme suau sol ajudar més que el repòs total al llit.' },
    es: { n: 'Lumbares', t: 'Lumbares y ciática', p: 'Lumbalgia, ciática o la tensión de pasar el día sentado. Buscamos dónde nace el dolor, no solo dónde duele.', s: ['Dolor al levantarme', 'Baja por la pierna', 'Dolor estando sentado', 'Bloqueo repentino'], k: 'Osteopatía, fisioterapia, hijama', tip: 'Caminar a ritmo suave suele ayudar más que el reposo total en cama.' } },
  { id: 'maluc', side: 'back', x: 76, y: 240,
    ca: { n: 'Maluc', t: 'Maluc i glutis', p: "Dolor al costat del maluc quan t'estires, el múscul piriforme carregat o rigidesa en caminar o córrer.", s: ['Mal en dormir de costat', 'Rigidesa en caminar', 'Mal al gluti', 'Mal en córrer'], k: 'Fisioteràpia, osteopatia, acupuntura', tip: "Estira el gluti: assegut, creua el turmell sobre el genoll contrari i inclina't endavant." },
    es: { n: 'Cadera', t: 'Cadera y glúteos', p: 'Dolor en el lado de la cadera al tumbarte, el músculo piramidal cargado o rigidez al caminar o correr.', s: ['Dolor al dormir de lado', 'Rigidez al caminar', 'Dolor en el glúteo', 'Dolor al correr'], k: 'Fisioterapia, osteopatía, acupuntura', tip: 'Estira el glúteo: sentado, cruza el tobillo sobre la rodilla contraria e inclínate hacia delante.' } },
  { id: 'estres', side: 'all',
    ca: { n: 'Estrès i son', t: 'Estrès, ansietat i insomni', p: "Quan el cap no para, el cos també es tensa. L'acupuntura i el ioga ajuden a baixar revolucions i a dormir millor.", s: ['Ansietat', 'Insomni', 'Cansament', 'Tensió general'], k: 'Acupuntura, ioga', tip: 'Abans de dormir: 5 minuts de respiració lenta, agafant aire en 4 temps i deixant-lo anar en 6.' },
    es: { n: 'Estrés y sueño', t: 'Estrés, ansiedad e insomnio', p: 'Cuando la cabeza no para, el cuerpo también se tensa. La acupuntura y el yoga ayudan a bajar revoluciones y a dormir mejor.', s: ['Ansiedad', 'Insomnio', 'Cansancio', 'Tensión general'], k: 'Acupuntura, yoga', tip: 'Antes de dormir: 5 minutos de respiración lenta, cogiendo aire en 4 tiempos y soltándolo en 6.' } }
];

var TXT = {
  ca: { emptyT: 'Tria una zona per començar.', emptyP: "A la figura o a la llista. Si no ho tens clar, escriu igualment i en Juanjo et dirà si et pot ajudar.", durs: ['Uns dies', 'Unes setmanes', 'Mesos', "Més d'un any"], durMsg: ['uns dies', 'unes setmanes', 'mesos', "més d'un any"],
        hello: 'Hola Juanjo, et consulto per', notice: 'Noto', since: 'Fa', pain: 'Dolor', end: 'Voldria demanar cita.', generic: 'Hola Juanjo, voldria demanar cita.',
        send: 'Envia-ho per WhatsApp', sendGeneric: 'Escriu a en Juanjo', go: 'Prepara el missatge', note: 'Arrossega la figura per girar-la',
        painWords: ['Lleu: molesta, però pots fer vida normal', 'Moderat: et limita algunes coses', 'Fort: et costa fer el dia a dia', 'Molt fort: no et deixa descansar'],
        dockIdle: 'Esferal, Girona', dockAsk: 'Demana cita', dockSend: 'Envia' },
  es: { emptyT: 'Elige una zona para empezar.', emptyP: 'En la figura o en la lista. Si no lo tienes claro, escribe igualmente y Juanjo te dirá si te puede ayudar.', durs: ['Unos días', 'Unas semanas', 'Meses', 'Más de un año'], durMsg: ['unos días', 'unas semanas', 'meses', 'más de un año'],
        hello: 'Hola Juanjo, te consulto por', notice: 'Noto', since: 'Hace', pain: 'Dolor', end: 'Quería pedir cita.', generic: 'Hola Juanjo, quería pedir cita.',
        send: 'Envíalo por WhatsApp', sendGeneric: 'Escribe a Juanjo', go: 'Prepara el mensaje', note: 'Arrastra la figura para girarla',
        painWords: ['Leve: molesta, pero puedes hacer vida normal', 'Moderado: te limita algunas cosas', 'Fuerte: te cuesta el día a día', 'Muy fuerte: no te deja descansar'],
        dockIdle: 'Esferal, Girona', dockAsk: 'Pide cita', dockSend: 'Enviar' }
};

var HALF = 'M100 56 L107 57 C108.5 63 109 69 111 73 C118 76.5 128 78 136 81 C146 84.5 151.5 92 152.5 102 C153.5 114 154 126 155.5 138 C156.5 150 158.5 161 160.5 172 C163 186 166 200 168 213 C169.5 221 171.5 229 171 237 C172 245 171.5 255 167.5 261.5 C164 266 159.5 263 159 255 C158 247 157 239 156 231 C153.5 219 150.5 205 147.5 191 C145 179 143 166 141.2 152 C140 140 139.2 128 138.2 118 C136.2 132 134.2 146 133 160 C132 172 131.3 182 133 194 C135.8 206 139 218 139 232 C139.2 248 137.2 262 135.2 278 C133.2 296 131.2 312 130.2 326 C129.2 340 131.2 352 131.4 366 C131.4 384 128.4 400 126.4 414 C126 422 127 430 131.8 436 C135.4 441 132.6 446.5 124 446.5 L114.2 446.5 C111 440 113 432 114 424 C115.2 408 114.2 392 113.2 376 C112.2 360 113.2 346 113.4 332 C113.4 316 110.4 298 107.4 280 C105.4 268 103 258 100 254 Z';

// The figure takes its colours from CSS custom properties, so each design can restyle it:
// --fig-1 (lit side), --fig-2 (mid), --fig-3 (shadow side), --fig-floor, --fig-line
var FIGURE = '<svg id="fig" viewBox="0 0 200 470" role="group" aria-label="Figura del cos">' +
  '<defs>' +
  '<linearGradient id="fg-side" x1="100" y1="0" x2="175" y2="0" gradientUnits="userSpaceOnUse"><stop offset="0" style="stop-color:var(--fig-1)"/><stop offset=".55" style="stop-color:var(--fig-2)"/><stop offset="1" style="stop-color:var(--fig-3)"/></linearGradient>' +
  '<radialGradient id="fg-head" cx=".42" cy=".38" r=".7"><stop offset="0" style="stop-color:var(--fig-1)"/><stop offset=".7" style="stop-color:var(--fig-2)"/><stop offset="1" style="stop-color:var(--fig-3)"/></radialGradient>' +
  '<radialGradient id="fg-floor" cx=".5" cy=".5" r=".5"><stop offset="0" style="stop-color:var(--fig-floor)"/><stop offset="1" style="stop-color:var(--fig-floor);stop-opacity:0"/></radialGradient>' +
  '<filter id="fg-soft" x="-20%" y="-10%" width="140%" height="120%"><feDropShadow dx="0" dy="6" stdDeviation="7" flood-color="#000" flood-opacity=".10"/></filter>' +
  '<path id="fg-half" d="' + HALF + '"/>' +
  '</defs>' +
  '<ellipse class="fig-floor" cx="100" cy="450" rx="44" ry="7" fill="url(#fg-floor)"/>' +
  '<g class="fig-body" filter="url(#fg-soft)">' +
  '<use class="body" href="#fg-half" fill="url(#fg-side)"/>' +
  '<use class="body" href="#fg-half" fill="url(#fg-side)" transform="translate(200 0) scale(-1 1)"/>' +
  '<ellipse class="body" cx="100" cy="36" rx="19.5" ry="23.5" fill="url(#fg-head)"/>' +
  '</g>' +
  '<g class="fig-lines fig-front" fill="none" stroke-linecap="round">' +
  '<path d="M84 79 C90 82 96 82 100 80 C104 82 110 82 116 79"/><path d="M88 112 C93 117 98 117 100 115 C102 117 107 117 112 112"/><path d="M100 124 V186"/><path d="M118 322 C121 326 124 326 126 322"/><path d="M74 322 C76 326 79 326 82 322"/>' +
  '</g>' +
  '<g class="fig-lines fig-back" fill="none" stroke-linecap="round" style="display:none">' +
  '<path d="M100 66 V238" stroke-dasharray="1.5 5"/><path d="M83 92 C80 104 82 116 90 124"/><path d="M117 92 C120 104 118 116 110 124"/><path d="M86 246 C92 252 98 252 100 248 C102 252 108 252 114 246"/>' +
  '</g>' +
  '<g id="points"></g></svg>';

var $ = function (id) { return document.getElementById(id); };
var NS = 'http://www.w3.org/2000/svg';
var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
var EASE_OUT = 'cubic-bezier(0.23, 1, 0.32, 1)';
var PLUS_SVG = '<svg viewBox="0 0 12 12" aria-hidden="true"><path d="M6 1v10M1 6h10" fill="none" stroke-linecap="round"/></svg>';
var state = { lang: 'ca', view: 'front', zone: null, sym: [], dur: null, pain: 5 };

var turnEl = $('turn');
if (turnEl) turnEl.innerHTML = FIGURE;
var fig = $('fig'), pts = $('points');

ZONES.forEach(function (z) {
  if (pts && z.side !== 'all') {
    var g = document.createElementNS(NS, 'g');
    g.setAttribute('class', 'pt'); g.setAttribute('tabindex', '0'); g.setAttribute('role', 'button');
    g.dataset.id = z.id;
    [['hit', 18], ['halo', 9], ['dot', 6], ['core', 2.4]].forEach(function (c) {
      var el = document.createElementNS(NS, 'circle');
      el.setAttribute('class', c[0]); el.setAttribute('cx', z.x); el.setAttribute('cy', z.y); el.setAttribute('r', c[1]);
      g.appendChild(el);
    });
    var down = null;
    g.addEventListener('pointerdown', function (e) { down = { x: e.clientX, y: e.clientY }; g.classList.add('press'); });
    g.addEventListener('pointerup', function (e) {
      g.classList.remove('press');
      if (!down) return;
      var moved = Math.hypot(e.clientX - down.x, e.clientY - down.y); down = null;
      if (moved < 12 && !(drag && drag.active)) pick(z.id);
    });
    g.addEventListener('pointercancel', function () { down = null; g.classList.remove('press'); });
    g.addEventListener('pointerleave', function () { g.classList.remove('press'); peek(z.id, false); });
    g.addEventListener('pointerenter', function (e) { if (e.pointerType === 'mouse') peek(z.id, true); });
    g.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); pick(z.id); } });
    pts.appendChild(g);
  }
  var list = $('list-' + z.side);
  if (list) {
    var b = document.createElement('button');
    b.type = 'button'; b.className = 'plus'; b.dataset.id = z.id;
    b.innerHTML = '<span class="row"><span class="ic">' + PLUS_SVG + '</span><span class="lbl"></span></span><span class="txt"></span><a class="go" href="#detail"></a>';
    b.addEventListener('click', function (e) { if (e.target.closest('.go')) return; pick(z.id); });
    b.addEventListener('pointerenter', function (e) { if (e.pointerType === 'mouse') peek(z.id, true); });
    b.addEventListener('pointerleave', function () { peek(z.id, false); });
    list.appendChild(b);
  }
});

if ($('durations')) [0, 1, 2, 3].forEach(function (i) {
  var b = document.createElement('button');
  b.type = 'button'; b.dataset.i = i;
  b.addEventListener('click', function () { state.dur = state.dur === i ? null : i; render(); });
  $('durations').appendChild(b);
});
if ($('pain')) $('pain').addEventListener('input', function (e) { state.pain = +e.target.value; haptic(4); render(); });

if (pts) pts.querySelectorAll('.pt').forEach(function (g, i) {
  if (!g.animate) return;
  var delays = [140, 180, 214, 244, 270, 292, 312, 330, 346, 360];
  g.style.transformBox = 'fill-box'; g.style.transformOrigin = 'center';
  g.animate(reduce ? [{ opacity: 0 }, { opacity: 1 }] : [{ opacity: 0, transform: 'scale(0.9)' }, { opacity: 1, transform: 'scale(1)' }],
    { duration: 280, delay: delays[i] || 360, easing: EASE_OUT, fill: 'backwards' });
});

// Hovering a list item lights its dot on the figure, and the other way round
function peek(id, on) {
  document.querySelectorAll('.pt[data-id="' + id + '"], .plus[data-id="' + id + '"]').forEach(function (el) { el.classList.toggle('peek', on); });
}

function haptic(ms) {
  var touched = !navigator.userActivation || navigator.userActivation.hasBeenActive;
  if (navigator.vibrate && touched && window.matchMedia('(pointer: coarse)').matches) navigator.vibrate(ms);
}

function swapIn() {
  ['d-title', 'd-desc', 'd-facts'].forEach(function (id) {
    var el = $(id);
    if (!el || !el.animate) return;
    el.animate(reduce ? [{ opacity: 0.4 }, { opacity: 1 }] : [{ opacity: 0, filter: 'blur(2px)', transform: 'translateY(4px)' }, { opacity: 1, filter: 'blur(0)', transform: 'none' }],
      { duration: 220, easing: EASE_OUT });
  });
}

function pick(id) {
  var z = ZONES.find(function (q) { return q.id === id; });
  var changed = state.zone !== id;
  if (changed) state.sym = [];
  state.zone = id;
  render();
  if (z.side !== 'all') turnTo(z.side);
  if (changed) {
    swapIn(); haptic(8);
    if (window.innerWidth <= 860) {
      var card = document.querySelector('.plus[data-id="' + id + '"]');
      if (card) {
        var r = card.getBoundingClientRect();
        if (r.top > window.innerHeight - 140 || r.bottom < 60) card.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'center' });
      }
    }
  }
  document.documentElement.dataset.zone = id;
}

function setLang(l) {
  state.lang = l;
  document.documentElement.lang = l;
  if ($('b-ca')) $('b-ca').setAttribute('aria-pressed', l === 'ca');
  if ($('b-es')) $('b-es').setAttribute('aria-pressed', l === 'es');
  document.querySelectorAll('[data-t]').forEach(function (el) {
    var parts = el.getAttribute('data-t').split('|');
    el.innerHTML = l === 'es' ? parts[1] : parts[0];
  });
  render();
}

function message(z, d, T) {
  if (!z) return T.generic;
  var m = T.hello + ': ' + d.n.toLowerCase() + '.';
  if (state.sym.length) m += ' ' + T.notice + ': ' + state.sym.map(function (i) { return d.s[i].toLowerCase(); }).join(', ') + '.';
  if (state.dur !== null) m += ' ' + T.since + ' ' + T.durMsg[state.dur] + '.';
  return m + ' ' + T.pain + ': ' + state.pain + '/10. ' + T.end;
}

function setText(id, v) { var el = $(id); if (el) el.textContent = v; }

function render() {
  var T = TXT[state.lang];
  var z = ZONES.find(function (q) { return q.id === state.zone; });
  var d = z ? z[state.lang] : null;

  if (fig) {
    fig.querySelector('.fig-front').style.display = state.view === 'front' ? '' : 'none';
    fig.querySelector('.fig-back').style.display = state.view === 'back' ? '' : 'none';
    fig.classList.toggle('whole', !!z && z.side === 'all');
  }
  if ($('v-front')) $('v-front').setAttribute('aria-pressed', state.view === 'front');
  if ($('v-back')) $('v-back').setAttribute('aria-pressed', state.view === 'back');
  setText('fig-note', T.note);
  if (pts) pts.querySelectorAll('.pt').forEach(function (g) {
    var q = ZONES.find(function (x) { return x.id === g.dataset.id; });
    var on = q.id === state.zone;
    g.classList.toggle('hidden', q.side !== state.view);
    g.classList.toggle('on', on);
    g.setAttribute('aria-label', q[state.lang].n);
    g.setAttribute('aria-pressed', on);
  });
  document.querySelectorAll('.plus').forEach(function (b) {
    var q = ZONES.find(function (x) { return x.id === b.dataset.id; });
    b.querySelector('.lbl').textContent = q[state.lang].n;
    b.querySelector('.txt').textContent = q[state.lang].p;
    b.querySelector('.go').textContent = T.go;
    b.setAttribute('aria-expanded', q.id === state.zone);
  });

  if ($('detail')) $('detail').classList.toggle('on', !!z);
  setText('d-title', z ? d.t : T.emptyT);
  setText('d-desc', z ? d.p : T.emptyP);
  if ($('d-facts')) $('d-facts').style.display = z ? '' : 'none';
  if ($('d-quick')) $('d-quick').style.display = z ? 'none' : '';
  if (z) { setText('d-tech', d.k); setText('d-tip', d.tip); }

  if ($('builder')) $('builder').classList.toggle('disabled', !z);
  var sy = $('symptoms');
  if (sy) {
    sy.innerHTML = '';
    (z ? d.s : ['…', '…', '…']).forEach(function (s, i) {
      var b = document.createElement('button');
      b.type = 'button'; b.textContent = s;
      b.setAttribute('aria-pressed', state.sym.indexOf(i) > -1);
      b.addEventListener('click', function () {
        var k = state.sym.indexOf(i);
        if (k > -1) state.sym.splice(k, 1); else state.sym.push(i);
        render();
      });
      sy.appendChild(b);
    });
  }
  if ($('durations')) $('durations').querySelectorAll('button').forEach(function (b) {
    b.textContent = T.durs[+b.dataset.i];
    b.setAttribute('aria-pressed', state.dur === +b.dataset.i);
  });
  setText('pain-out', state.pain);
  if ($('pain-out')) $('pain-out').style.setProperty('--pain', (state.pain - 1) / 9);
  var w = T.painWords;
  setText('pain-word', state.pain <= 3 ? w[0] : state.pain <= 6 ? w[1] : state.pain <= 8 ? w[2] : w[3]);
  var msg = message(z, d, T);
  setText('preview', msg);
  var href = 'https://wa.me/34722128393?text=' + encodeURIComponent(msg);
  if ($('wa')) { $('wa').textContent = z ? T.send : T.sendGeneric; $('wa').href = href; }
  setText('dock-text', z ? d.n : T.dockIdle);
  if ($('dock-btn')) { $('dock-btn').textContent = z ? T.dockSend : T.dockAsk; $('dock-btn').href = href; }
}

// ---- Turning figure: spring on rotateY (damping 0.8, response 0.4), drag to turn ----
var spin = { a: 0, v: 0, target: 0, raf: 0 };
function sideOf(a) { var m = ((a % 360) + 360) % 360; return (m > 90 && m < 270) ? 'back' : 'front'; }
function applyAngle() {
  if (!fig) return;
  var m = ((spin.a % 360) + 360) % 360;
  var vis = m > 270 ? m - 360 : (m > 90 ? m - 180 : m);
  fig.style.transform = 'rotateY(' + vis.toFixed(2) + 'deg)';
  var s = sideOf(spin.a);
  if (s !== state.view) { state.view = s; render(); }
}
function springTo(target, velocity) {
  cancelAnimationFrame(spin.raf);
  spin.target = target;
  if (velocity !== undefined) spin.v = velocity;
  if (reduce) {
    spin.a = target; spin.v = 0; applyAngle();
    if (fig && fig.animate) fig.animate([{ opacity: 0.35 }, { opacity: 1 }], { duration: 200, easing: 'ease' });
    return;
  }
  var k = Math.pow(2 * Math.PI / 0.4, 2), c = 4 * Math.PI * 0.8 / 0.4, last = performance.now();
  (function step(now) {
    var dt = Math.min(0.032, (now - last) / 1000); last = now;
    spin.v += (-k * (spin.a - spin.target) - c * spin.v) * dt;
    spin.a += spin.v * dt;
    if (Math.abs(spin.v) < 1 && Math.abs(spin.a - spin.target) < 0.3) { spin.a = spin.target; spin.v = 0; applyAngle(); return; }
    applyAngle();
    spin.raf = requestAnimationFrame(step);
  })(last);
}
function turnTo(side) {
  var base = Math.round(spin.a / 180) * 180, best = null;
  [base - 180, base, base + 180].forEach(function (t) {
    if (sideOf(t) === side && (best === null || Math.abs(t - spin.a) < Math.abs(best - spin.a))) best = t;
  });
  springTo(best);
}

var drag = null, swallowClick = false;
if (turnEl) {
  turnEl.addEventListener('pointerdown', function (e) {
    if (e.button !== 0) return;
    swallowClick = false;
    drag = { x0: e.clientX, y0: e.clientY, a0: spin.a, active: false, id: e.pointerId, hist: [] };
  });
  turnEl.addEventListener('pointermove', function (e) {
    if (!drag) return;
    var dx = e.clientX - drag.x0, dy = e.clientY - drag.y0;
    if (!drag.active) {
      if (Math.abs(dy) > 10 && Math.abs(dy) > Math.abs(dx)) { drag = null; return; }
      if (Math.abs(dx) < 10) return;
      drag.active = true; drag.x0 = e.clientX; drag.a0 = spin.a;
      cancelAnimationFrame(spin.raf);
      turnEl.setPointerCapture(drag.id);
      turnEl.classList.add('dragging');
    }
    spin.a = drag.a0 + (e.clientX - drag.x0) * 0.75;
    applyAngle();
    drag.hist.push({ x: e.clientX, t: e.timeStamp });
    if (drag.hist.length > 5) drag.hist.shift();
  });
  var endDrag = function () {
    if (!drag) return;
    var d = drag; drag = null;
    if (!d.active) return;
    turnEl.classList.remove('dragging');
    swallowClick = true;
    var h = d.hist, v = 0;
    if (h.length > 1) { var dt = (h[h.length - 1].t - h[0].t) / 1000; if (dt > 0) v = (h[h.length - 1].x - h[0].x) / dt * 0.75; }
    springTo(Math.round((spin.a + (v / 1000) * 0.99 / 0.01) / 180) * 180, v);
  };
  turnEl.addEventListener('pointerup', endDrag);
  turnEl.addEventListener('pointercancel', endDrag);
  turnEl.addEventListener('click', function (e) { if (swallowClick) { e.stopPropagation(); e.preventDefault(); swallowClick = false; } }, true);
}

// Header edge
var topEl = $('top');
if (topEl) {
  var onScroll = function () { topEl.classList.toggle('scrolled', window.scrollY > 4); };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}

// Scroll progress for a statement section (--p from 0 to 1)
var moment = $('moment'), ticking = false;
if (moment && !reduce) {
  var updateP = function () {
    ticking = false;
    var r = moment.getBoundingClientRect(), vh = window.innerHeight;
    moment.style.setProperty('--p', Math.min(1, Math.max(0, (vh - r.top) / (vh + r.height * 0.5))).toFixed(3));
  };
  window.addEventListener('scroll', function () { if (!ticking) { ticking = true; requestAnimationFrame(updateP); } }, { passive: true });
  updateP();
}

// Local nav: mark the section being read
var navLinks = document.querySelectorAll('.local-nav a');
// The current section is the last one whose top has passed 40% of the screen
if (navLinks.length) {
  var spyTick = false;
  var spy = function () {
    spyTick = false;
    var line = window.innerHeight * 0.4, cur = null;
    navLinks.forEach(function (a) { var el = $(a.getAttribute('href').slice(1)); if (el && el.getBoundingClientRect().top <= line) cur = a; });
    if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) cur = navLinks[navLinks.length - 1];
    navLinks.forEach(function (a) { a.classList.toggle('here', a === cur); });
    if (cur && cur.parentNode.scrollWidth > cur.parentNode.clientWidth) {
      var nav = cur.parentNode, l = cur.offsetLeft - nav.offsetLeft;
      if (l < nav.scrollLeft || l + cur.offsetWidth > nav.scrollLeft + nav.clientWidth) nav.scrollTo({ left: l - 22, behavior: reduce ? 'auto' : 'smooth' });
    }
  };
  window.addEventListener('scroll', function () { if (!spyTick) { spyTick = true; requestAnimationFrame(spy); } }, { passive: true });
  spy();
}

// Mobile dock
var dock = $('dock'), heroBtn = document.querySelector('[data-hero-cta]'), contact = $('contacte');
if (dock && heroBtn && contact && 'IntersectionObserver' in window) {
  var heroGone = false, contactIn = false;
  var updateDock = function () { var on = heroGone && !contactIn; dock.classList.toggle('show', on); dock.setAttribute('aria-hidden', !on); if ($('dock-btn')) $('dock-btn').tabIndex = on ? 0 : -1; };
  new IntersectionObserver(function (e) { heroGone = !e[0].isIntersecting; updateDock(); }).observe(heroBtn);
  new IntersectionObserver(function (e) { contactIn = e[0].isIntersecting; updateDock(); }, { threshold: 0.15 }).observe(contact);
}

// Swipe rows with dots
document.querySelectorAll('.dots').forEach(function (dots) {
  var row = $(dots.dataset.for);
  if (!row) return;
  var items = row.children;
  for (var i = 0; i < items.length; i++) {
    (function (i) {
      var b = document.createElement('button');
      b.type = 'button'; b.setAttribute('aria-label', (i + 1) + ' / ' + items.length);
      b.addEventListener('click', function () { items[i].scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', inline: 'center', block: 'nearest' }); });
      dots.appendChild(b);
    })(i);
  }
  var sync = function () {
    var c = row.scrollLeft + row.clientWidth / 2, best = 0, dist = Infinity;
    for (var i = 0; i < items.length; i++) { var m = items[i].offsetLeft + items[i].offsetWidth / 2, dd = Math.abs(m - c); if (dd < dist) { dist = dd; best = i; } }
    dots.querySelectorAll('button').forEach(function (b, i) { b.setAttribute('aria-current', i === best); });
  };
  row.addEventListener('scroll', function () { requestAnimationFrame(sync); }, { passive: true });
  sync();
});

window.setLang = setLang;
window.setView = function (v) { turnTo(v); };
window.esferal = { pick: pick, state: state, turnTo: turnTo };
setLang('ca');
})();
