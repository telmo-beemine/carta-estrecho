import { corregirPER } from './motor.js';

const root = document.querySelector('#lector');
const params = new URLSearchParams(location.search);
const key = window.PER.examKey;
let bank, booklets, exam, attempt, attempts = {}, interval, clock;
try { attempts = JSON.parse(localStorage.getItem(key)) || {}; } catch { /* Primer intento. */ }

function el(tag, text, parent = root, cls = '') {
  const node = document.createElement(tag);
  node.className = cls;
  if (text) node.textContent = text;
  parent.append(node);
  return node;
}
function button(label, fn, parent, primary = false) {
  const b = el('button', label, parent, primary ? 'control main' : 'control');
  b.type = 'button';
  b.onclick = fn;
  return b;
}
function link(text, href, parent, cls = 'text-link') {
  const a = el('a', text, parent, cls);
  a.href = href;
  return a;
}
function save() {
  attempts[exam.id] = attempt;
  try { localStorage.setItem(key, JSON.stringify(attempts)); window.PER.guardar(); } catch { /* Se conserva en memoria. */ }
}
function reset() { clearInterval(interval); root.replaceChildren(); }
function heading(title) { const h = el('h1', title); h.tabIndex = -1; h.focus({preventScroll: true}); }
function catalog() {
  reset();
  const region = params.get('zona');
  heading(region ? 'Exámenes PER · ' + region : 'Exámenes oficiales del PER');
  const locales = bank.filter(e => !region || e.lugar === region);
  const documents = booklets.filter(e => !region || e.lugar === region);
  const nav = el('nav', '', root);
  nav.setAttribute('aria-label', 'Filtrar por comunidad');
  link('Todas', './', nav);
  for (const zone of new Set([...bank, ...booklets].map(e => e.lugar))) {
    const item = link(zone, '?zona=' + encodeURIComponent(zone), nav);
    if (zone === region) item.setAttribute('aria-current','page');
  }
  if (!locales.length && !documents.length) el('p', 'Todavía no hay modelos de esta comunidad en el catálogo.');
  if (locales.length) el('h2','Test online');
  for (const e of locales) {
    const card = el('article', '', root, 'per-card');
    el('h2', e.titulo, card);
    el('p', '45 preguntas · 90 minutos · Corrección gratuita' + (e.fuente.provisional ? ' · Plantilla provisional' : ''), card);
    link(attempts[e.id] ? 'Abrir mi intento →' : 'Abrir examen →', '?modelo=' + encodeURIComponent(e.id), card, 'button');
  }
  if (documents.length) el('h2', 'Cuadernillos oficiales con hoja de práctica');
  for (const doc of documents) {
    const card = el('article','',root,'per-card');
    el('h3',doc.titulo,card);
    el('p',doc.resuelto ? 'PDF resuelto y hoja de respuestas · 45 preguntas' : 'Cuadernillo, plantilla y hoja de respuestas · 45 preguntas',card);
    link('Abrir hoja de práctica →','cuadernillo.html?id=' + encodeURIComponent(doc.id),card,'button');
  }
}
function start() {
  attempt = { respuestas: {}, indice: 0, fin: Date.now() + exam.duracion_minutos * 60000, terminado: false };
  save(); question();
}
function intro() {
  reset(); heading(exam.titulo);
  el('p', '45 preguntas · 90 minutos. Para aprobar necesitas 32 aciertos y respetar los límites de balizamiento, RIPA y carta.', root, 'per-source');
  el('p', 'Puedes retomar el intento en este navegador. El tiempo sigue corriendo al cerrar la página.');
  button('Empezar examen', start, root, true);
}
function tick() {
  const seconds = Math.max(0, Math.ceil((attempt.fin - Date.now()) / 1000));
  if (!seconds) { finish(); return; }
  clock.textContent = 'Tiempo restante ' + Math.floor(seconds/60) + ':' + String(seconds % 60).padStart(2, '0');
}
function question() {
  reset();
  if (Date.now() >= attempt.fin) { finish(); return; }
  const q = exam.preguntas[attempt.indice];
  el('p', exam.titulo, root, 'eyebrow');
  heading('Pregunta ' + q.numero + ' de 45');
  el('p', q.bloque);
  clock = el('p', '', root, 'per-source'); tick(); interval = setInterval(tick, 1000);
  const field = el('fieldset');
  el('legend', q.enunciado, field);
  q.opciones.forEach((opcion, i) => {
    const label = el('label', '', field, 'per-option');
    const radio = el('input', '', label);
    radio.type = 'radio'; radio.name = 'opcion'; radio.checked = attempt.respuestas[q.id] === i;
    radio.onchange = () => { attempt.respuestas[q.id] = i; save(); };
    el('span', 'ABCD'[i] + '. ' + opcion, label);
  });
  const materials = (exam.materiales || []).filter(m => m.preguntas.includes(q.numero));
  if (materials.length || q.pagina) {
    const refs = el('details'); el('summary', 'Material para resolver la pregunta', refs);
    for (const m of materials) {
      el('p', m.nombre, refs);
      if (m.datos_para_resolver) el('p', m.datos_para_resolver, refs);
      if (m.url) link('Abrir la tabla oficial ↗', m.url, refs).target = '_blank';
    }
    const source = q.pagina ? link('Ver la página del cuadernillo ↗', exam.fuente.cuadernillo.split('#')[0] + '#page=' + q.pagina, refs)
      : link('Abrir el cuadernillo oficial ↗', exam.fuente.cuadernillo, refs);
    source.target = '_blank';
    if (q.numero >= 42) link('Abrir carta en otra pestaña ↗','../carta/index.html#papel',refs).target = '_blank';
  }
  const controls = el('nav');
  const go = n => { attempt.indice = n; save(); question(); };
  button('Anterior', () => go(attempt.indice - 1), controls).disabled = attempt.indice === 0;
  button('Dejar en blanco', () => { delete attempt.respuestas[q.id]; save(); question(); }, controls);
  if (attempt.indice < 44) button('Siguiente →', () => go(attempt.indice + 1), controls, true);
  const salto = el('select', '', controls);
  salto.setAttribute('aria-label', 'Ir a una pregunta');
  exam.preguntas.forEach((item, i) => {
    const opt = el('option', item.numero + (Object.hasOwn(attempt.respuestas, item.id) ? ' · respondida' : ' · en blanco'), salto);
    opt.value = i; opt.selected = i === attempt.indice;
  });
  salto.onchange = () => go(Number(salto.value));
  button('Terminar y corregir', () => {
    const blancos = 45 - Object.keys(attempt.respuestas).length;
    if (confirm(blancos ? 'Quedan ' + blancos + ' preguntas en blanco. ¿Terminar y corregir?' : '¿Entregar el examen para corregirlo?')) finish();
  }, root, attempt.indice === 44);
}
function finish() { attempt.terminado = true; save(); result(); }
function result() {
  reset();
  const r = corregirPER(exam, attempt.respuestas);
  heading(r.aprobado ? 'Examen aprobado' : 'Examen no aprobado');
  el('p', exam.titulo);
  el('p', r.aciertos + ' aciertos de 45 · ' + r.errores + ' respuestas incorrectas · ' + r.enBlanco + ' en blanco.', root, 'per-source');
  for (const motivo of r.motivos) el('p', motivo);
  if (exam.fuente.provisional) el('p', 'Simulación basada en una plantilla provisional.');
  el('h2', 'Resultados por materia');
  for (const [bloque,v] of Object.entries(r.porBloque)) el('p', bloque + ' · ' + v.aciertos + ' de ' + v.total);
  el('h2','Revisar las 45 preguntas');
  for (const q of exam.preguntas) {
    const d = el('details'); el('summary', q.numero + '. ' + q.enunciado, d);
    const n = attempt.respuestas[q.id];
    el('p', 'Tu respuesta · ' + (n == null ? 'En blanco' : q.opciones[n]), d);
    el('p', 'Respuesta correcta · ' + q.opciones[q.respuesta_correcta], d);
    el('p', q.explicacion, d);
  }
  const nav = el('nav');
  button('Repetir este examen', () => { if (confirm('¿Sustituir este intento por uno nuevo?')) start(); }, nav);
  link('Elegir otra convocatoria →', './', nav);
  link('Ver plantilla oficial ↗', exam.fuente.plantilla, nav).target = '_blank';
}
try {
  const resp = await fetch('../data/examenes-per.json');
  if (!resp.ok) throw new Error();
  bank = (await resp.json()).examenes;
  await window.PER.ready;
  exam = bank.find(e => e.id === params.get('modelo'));
  if (!exam) {
    const documents = await fetch('cuadernillos.json');
    if (!documents.ok) throw new Error();
    booklets = await documents.json();
    catalog();
  }
  else {
    attempt = attempts[exam.id];
    if (!attempt || !attempt.respuestas || !Number.isInteger(attempt.indice) || attempt.indice < 0 || attempt.indice >= 45 || !Number.isFinite(attempt.fin)) intro();
    else if (attempt.terminado) result();
    else question();
  }
} catch {
  reset(); heading('No se ha podido abrir el examen');
  el('p','Comprueba que la web se ha abierto desde el servidor local o la beta.');
  button('Volver a intentarlo', () => location.reload(), root);
}
