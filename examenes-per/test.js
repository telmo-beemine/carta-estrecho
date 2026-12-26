import { corregirPER } from './motor.js';

const root = document.querySelector('#lector');
const guide = document.querySelector('#guia-examen');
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
  if (!region && guide) root.append(guide);
  const locales = bank.filter(e => !region || e.lugar === region);
  const documents = booklets.filter(e => !region || e.lugar === region);
  const nav = el('nav', '', root);
  nav.setAttribute('aria-label', 'Filtrar por comunidad');
  const all = link('Todas', './', nav);
  if (!region) all.setAttribute('aria-current','page');
  for (const zone of new Set([...bank, ...booklets].map(e => e.lugar))) {
    const item = link(zone, '?zona=' + encodeURIComponent(zone), nav);
    if (zone === region) item.setAttribute('aria-current','page');
  }
  const guias = {'Madrid':'madrid','Cataluña':'cataluna','Andalucía':'andalucia','Comunitat Valenciana':'valencia','Baleares':'baleares','Murcia':'murcia'};
  if (Object.hasOwn(guias, region)) link('Guía del PER en ' + region + ' →', '../test-per-' + guias[region] + '/');
  if (!locales.length && !documents.length) el('p', 'Todavía no hay modelos de esta comunidad en el catálogo.');
  if (locales.length) el('h2','Test online');
  for (const e of locales) {
    const card = el('article', '', root, 'per-card');
    el('h2', e.titulo, card);
    el('p', '45 preguntas · 90 minutos · Corrección gratuita' + (e.fuente.provisional ? ' · Plantilla provisional' : ''), card);
    const actual = attempts[e.id];
    let action = 'Abrir examen →';
    if (actual?.terminado) {
      action = 'Ver corrección →';
      try {
        const score = corregirPER(e,actual.respuestas);
        el('strong',(score.aprobado ? 'Aprobado' : 'No aprobado') + ' · ' + score.aciertos + '/45',card);
      } catch { /* La convocatoria puede haber cambiado. */ }
    } else if (actual?.respuestas) {
      action = actual.fin > Date.now() ? 'Continuar examen →' : 'Ver corrección →';
      el('strong',Object.keys(actual.respuestas).length+' de 45 contestadas',card);
    }
    link(action, '?modelo=' + encodeURIComponent(e.id), card, 'button');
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
function finish() { attempt.terminado = true; attempt.entrega = Date.now(); save(); result(); }
function result() {
  reset();
  const r = corregirPER(exam, attempt.respuestas);
  heading(r.aprobado ? 'Examen aprobado' : 'Examen no aprobado');
  el('p', exam.titulo);
  el('p', r.aciertos + ' aciertos de 45 · ' + r.errores + ' respuestas incorrectas · ' + r.enBlanco + ' en blanco.', root, 'per-source');
  for (const motivo of r.motivos) el('p', motivo);
  if (exam.fuente.provisional) el('p', 'Simulación basada en una plantilla provisional.');
  const pendientes = Object.entries(r.porBloque).filter(([,v])=>v.fallos);
  const prioridad = ([,v]) => (v.maxFallos !== null && v.fallos > v.maxFallos ? 1 : 0) + v.fallos / v.total;
  pendientes.sort((a,b) => prioridad(b) - prioridad(a));
  if (pendientes.length) {
    const [tema,v] = pendientes[0];
    const consejo = el('div','',root,'study-advice');
    el('strong','Empieza por ' + tema,consejo);
    el('p',v.aciertos + ' de ' + v.total + ' aciertos.' +
      (v.maxFallos !== null && v.fallos > v.maxFallos ? ' Para superar este bloque necesitas al menos ' + (v.total-v.maxFallos) + '.' : ' Es la materia con menor proporción de aciertos.'),consejo);
    const indice = Object.keys(r.porBloque).indexOf(tema)+1;
    const recurso = {5:'temario-per/balizamiento/',11:'ejercicios-carta-nautica-per/'}[indice] || 'temario-per/#tema-'+indice;
    link('Repasar la teoría →','../'+recurso,consejo);
  }
  if (r.fallos) link('Practicar fallos y blancos →', '../practicar-per/?repaso=1&modelo=' + encodeURIComponent(exam.id), root, 'button');
  el('h2', 'Resultados por materia');
  const rows = el('div', '', root, 'score-list');
  Object.entries(r.porBloque).forEach(([bloque,v],i) => {
    const row = el('div', '', rows);
    const label = el('span', bloque, row);
    if (v.maxFallos !== null && v.fallos > v.maxFallos) el('small','Superas el límite de fallos',label);
    el('strong',v.aciertos + '/' + v.total,row);
    const a = link(v.fallos ? 'Practicar →' : 'Teoría →', v.fallos ? '../practicar-per/?tema=' + (i+1) : '../temario-per/#tema-' + (i+1),row);
    a.setAttribute('aria-label',a.textContent + ' ' + bloque);
  });
  el('h2','Revisar las 45 preguntas');
  const filter = el('nav');
  const mostrar = (tipo) => {
    for (const d of root.querySelectorAll('[data-estado]')) d.hidden = tipo !== 'Todas' && d.dataset.estado !== tipo;
    for (const btn of filter.children) btn.setAttribute('aria-pressed',String(btn.dataset.tipo === tipo));
  };
  for (const [tipo,n] of [['Todas',45],['Incorrectas',r.errores],['En blanco',r.enBlanco],['Correctas',r.aciertos]]) {
    const btn = button(tipo+' ('+n+')',()=>mostrar(tipo),filter);
    btn.dataset.tipo = tipo;
    btn.disabled = !n;
    btn.setAttribute('aria-pressed',String(tipo === 'Todas'));
  }
  for (const q of exam.preguntas) {
    const d = el('details'); el('summary', q.numero + '. ' + q.enunciado, d);
    const n = attempt.respuestas[q.id];
    d.dataset.estado = n == null ? 'En blanco' : n === q.respuesta_correcta ? 'Correctas' : 'Incorrectas';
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
