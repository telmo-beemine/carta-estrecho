import { letters, subjects, score, selectQuestions } from './motor.js';

const $ = id => document.getElementById(id);
function element(tag, value) {
  const node = document.createElement(tag);
  node.textContent = value;
  return node;
}
function action(label, fn) {
  const button = element('button', label);
  button.className = 'exam-secondary';
  button.addEventListener('click', fn);
  return button;
}

const prefix = 'cartaEstrechoPY.tests.v1.';
function read(key) {
  try { return JSON.parse(localStorage.getItem(prefix + key)); }
  catch { return null; }
}
function write(key, value) {
  try { localStorage.setItem(prefix + key, JSON.stringify(value)); }
  catch { $('aviso').textContent = 'Puedes continuar, pero este navegador no ha podido guardar el progreso.'; }
}

async function start() {
  const response = await fetch('banco.json');
  if (!response.ok) throw new Error('bank');
  const exams = await response.json();
  const bank = exams.flatMap(ex => ex.qs.map(q => ({...q, id: ex.id + '.' + q.n, exam: ex.id, source: ex.name})));
  const byId = new Map(bank.map(q => [q.id, q]));
  const params = new URLSearchParams(location.search);
  const exam = params.get('convocatoria') || exams[0].id;
  const subject = params.get('materia') || 'todas';
  const study = params.get('modo') === 'estudio';
  const booklet = exams.find(ex => ex.id === exam);
  if ((!booklet && !['aleatorio', 'fallos'].includes(exam)) || (subject !== 'todas' && !Object.hasOwn(subjects, subject))) {
    $('titulo').textContent = 'Esta selección no está en el catálogo';
    $('aviso').append(element('span', 'Vuelve a Exámenes de Patrón de Yate para elegir una convocatoria disponible.'));
    return;
  }
  const key = [exam, subject, study ? 'estudio' : 'examen'].join('.');
  function fresh() {
    const list = selectQuestions(bank, exam, subject, id => read('fallo.' + id));
    return { ids: list.map(q => q.id), answers: {}, index: 0, finished: false };
  }
  let state = read(key);
  if (!state || !Array.isArray(state.ids) || !state.ids.length || !state.ids.every(id => byId.has(id)) ||
      !state.answers || typeof state.answers !== 'object') state = fresh();
  let questions = state.ids.map(id => byId.get(id));
  if (!Number.isInteger(state.index) || !questions[state.index]) state.index = 0;
  function save() {
    write(key, state);
    if (!state.finished && Object.keys(state.answers).length) write('reciente', {exam, subject, study, title, key});
  }
  const title = booklet?.name || (exam === 'fallos' ? 'Repaso de fallos' : 'Test aleatorio');
  $('titulo').textContent = title;
  document.title = title + ' | Test de Patrón de Yate | Cursos de Barco';
  $('contexto').textContent = ['Patrón de Yate', study ? 'Estudio con explicación' : 'Examen con corrección final', subjects[subject]].filter(Boolean).join(' · ');

  function progress() {
    const answered = questions.filter(q => state.answers[q.id] || q.an).length;
    $('avance').textContent = answered + ' de ' + questions.length + ' completadas';
    $('barra').max = questions.length;
    $('barra').value = answered;
    $('salto').replaceChildren(...questions.map((q, i) => {
      const label = q.an ? ' · anulada' : state.answers[q.id] ? ' · respondida' : '';
      return new Option((i + 1) + label, i);
    }));
    $('salto').value = state.index;
  }

  function showQuestion(focus = false) {
    $('resumen').hidden = true;
    $('sesion').hidden = false;
    const q = questions[state.index], picked = state.answers[q.id];
    const reveal = state.finished || (study && !!picked) || q.an;
    $('materia').textContent = subjects[q.s] + ' · ' + q.source + ' · Pregunta original ' + q.n;
    $('enunciado').textContent = q.t;
    $('figura').hidden = !q.img;
    if (q.img) { $('figura').src = q.img; $('figura').alt = q.alt; }
    else $('figura').removeAttribute('src');
    $('carta').hidden = q.s !== 'C';
    $('opciones').replaceChildren(...q.o.map((option, i) => {
      const letter = letters[i], button = document.createElement('button');
      button.className = 'option';
      button.disabled = !!reveal;
      button.setAttribute('aria-pressed', String(letter === picked));
      button.append(element('b', letter), element('span', option));
      if (reveal && !q.an && (letter === q.a || letter === picked)) {
        button.classList.add(letter === q.a ? 'correct' : 'wrong');
        button.append(element('strong', letter === q.a ? 'Correcta' : 'Tu respuesta'));
      }
      button.onclick = () => {
        state.answers[q.id] = letter;
        if (study) write('fallo.' + q.id, letter !== q.a);
        save(); showQuestion();
        if (study) $('siguiente').hidden ? $('entregar').focus() : $('siguiente').focus();
        else $('opciones').children[i].focus();
      };
      return button;
    }));
    const feedback = $('explicacion');
    feedback.replaceChildren();
    if (reveal) {
      const verdict = q.an ? 'Pregunta anulada · suma un punto' : !picked ? 'Sin responder' : picked === q.a ? 'Respuesta correcta' : 'Respuesta incorrecta';
      feedback.append(element('strong', verdict), element('p', q.x));
      if (q.w) feedback.append(element('p', 'Nota sobre la clave. ' + q.w));
    }
    $('anterior').disabled = state.index === 0;
    $('siguiente').hidden = state.index === questions.length - 1;
    $('entregar').hidden = state.finished;
    $('ver-resultado').hidden = !state.finished;
    progress();
    if (focus) $('enunciado').focus();
  }

  function go(index) {
    state.index = index; save(); showQuestion(true);
  }
  function showResult(focus = true) {
    $('sesion').hidden = true;
    const box = $('resumen'), stats = score(questions, state.answers, booklet?.rule === 'cat');
    box.hidden = false;
    const wrong = questions.length - stats.points - stats.blank;
    const count = (n, singular, plural) => n + ' ' + (n === 1 ? singular : plural);
    box.replaceChildren(element('h2', stats.points + ' / ' + count(questions.length, 'punto', 'puntos')));
    box.append(element('p', [count(stats.correct, 'acierto', 'aciertos'), count(wrong, 'fallo', 'fallos'),
      stats.blank + ' en blanco', count(stats.annulled, 'anulada', 'anuladas')].join(' · ')));
    const list = document.createElement('ul');
    for (const [s, total] of Object.entries(stats.totals)) {
      list.append(element('li', subjects[s] + ' · ' + (total - stats.errors[s]) + ' / ' + total));
    }
    box.append(list);
    if (!study && stats.passed !== null && exam !== 'fallos') {
      box.append(element('strong', stats.passed ? 'Simulación aprobada' : 'Simulación suspendida'),
        element('p', 'Módulo genérico ' + (stats.general ? 'aprobado' : 'suspendido') + ' · Módulo de navegación ' + (stats.navigation ? 'aprobado' : 'suspendido')));
    }
    const controls = element('div', '');
    controls.className = 'exam-controls';
    const firstError = questions.findIndex(q => !q.an && state.answers[q.id] !== q.a);
    controls.append(action(firstError < 0 ? 'Revisar respuestas' : 'Revisar desde el primer fallo', () => go(Math.max(0, firstError))));
    controls.append(action(exam === 'fallos' ? 'Actualizar repaso de fallos' : 'Hacer otro intento', () => {
      state = fresh(); questions = state.ids.map(id => byId.get(id)); save(); openSession();
    }));
    box.append(controls);
    if (focus) box.focus();
  }
  function openSession() {
    if (!questions.length) {
      $('resumen').hidden = true; $('sesion').hidden = true;
      $('aviso').textContent = 'Todavía no tienes fallos pendientes en esta selección. Vuelve al catálogo y practica una convocatoria.';
    } else if (state.finished) showResult(false);
    else { save(); showQuestion(); }
  }
  $('siguiente').onclick = () => go(state.index + 1);
  $('anterior').onclick = () => go(state.index - 1);
  $('salto').onchange = e => go(Number(e.target.value));
  $('ver-resultado').onclick = () => showResult();
  $('entregar').onclick = () => {
    const left = questions.filter(q => !state.answers[q.id] && !q.an).length;
    if (left && !window.confirm('Quedan ' + left + ' sin responder. Contarán como errores. ¿Finalizar este intento?')) return;
    for (const q of questions) {
      if (!q.an && (!study || !state.answers[q.id])) write('fallo.' + q.id, state.answers[q.id] !== q.a);
    }
    state.finished = true; save(); showResult();
  };
  openSession();
}
start().catch(() => {
  $('titulo').textContent = 'No se ha podido abrir el test';
  $('aviso').replaceChildren(element('p', 'Comprueba que el servidor está activo y vuelve a intentarlo.'), action('Volver a cargar', () => location.reload()));
});
