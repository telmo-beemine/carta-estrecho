import { materias } from '../examenes-per/motor.js?v=materias';
import { bancoDePractica, elegirSesion } from './sesiones.js';

const selector = document.querySelector('#seleccion');
const panel = document.querySelector('#sesion');
const aviso = document.querySelector('#aviso');
const zona = document.querySelector('#zona');
const repaso = document.querySelector('#repaso');
const clave = 'per.practica.v1';
function leer(key) {
  try {
    const obj = JSON.parse(localStorage.getItem(key));
    if (obj && typeof obj === 'object' && !Array.isArray(obj)) return obj;
  } catch { /* Se puede practicar sin almacenamiento. */ }
  return {};
}
const registro = leer(clave);
let examenes, banco;
function nodo(parent, type, text, cls = '') {
  const el = document.createElement(type);
  el.textContent = text;
  el.className = cls;
  parent.append(el);
  return el;
}
function enlace(parent, text, href, cls = '') {
  const a = nodo(parent,'a',text,cls);
  a.href = href;
  return a;
}
function boton(parent, text, click, cls = 'button') {
  const btn = nodo(parent,'button',text,cls);
  btn.onclick = click;
  return btn;
}
function enfocar(el) {
  el.tabIndex = -1;
  el.focus({preventScroll:true});
  el.scrollIntoView({block:el.classList.contains('practice-feedback') ? 'center' : 'start',behavior:'instant'});
}
function actualizar() {
  banco = bancoDePractica(examenes, leer('per.intentos.v1'), registro);
  const items = banco.filter(item => !zona.value || item.examen.lugar === zona.value);
  const pendientes = items.filter(item => item.pendiente).length;
  const vistas = items.filter(item => item.fecha).length;
  document.querySelector('#balance').textContent = vistas + ' de ' + items.length + ' practicadas';
  document.querySelector('#avance').max = items.length || 1;
  document.querySelector('#avance').value = vistas;
  repaso.textContent = 'Repasar fallos y blancos (' + pendientes + ')';
  repaso.disabled = pendientes === 0;
  document.querySelector('#mezcla').disabled = !items.length;
  document.querySelectorAll('[data-materia]').forEach((fila,i) => {
    const propias = items.filter(item => item.q.bloque === materias[i][0]);
    const fallos = propias.filter(item => item.pendiente).length;
    fila.querySelector('small').textContent = propias.filter(item => item.fecha).length + ' de ' + propias.length +
      (fallos ? ' · ' + fallos + ' por repasar' : '');
    fila.querySelector('button').disabled = !propias.length;
  });
}
function volver() {
  selector.hidden = false;
  panel.hidden = true;
  panel.replaceChildren();
  history.replaceState(null,'',location.pathname);
  actualizar();
  enfocar(document.querySelector('h1'));
}
function empezar(filtro) {
  actualizar();
  const lista = elegirSesion(banco, filtro);
  const titulo = filtro.repaso ? 'Repaso de fallos y blancos' : filtro.tema || 'Práctica mixta';
  selector.hidden = true;
  panel.hidden = false;
  let puntos = 0;
  function cabecera() {
    panel.replaceChildren();
    const top = nodo(panel,'div','','session-top');
    nodo(top,'strong',titulo);
    boton(top,'Cambiar de sesión',volver,'plain');
  }
  function final() {
    cabecera();
    const h = nodo(panel,'h2', lista.length ? puntos + ' de ' + lista.length + ' correctas' : 'No quedan preguntas pendientes');
    const quedan = elegirSesion(banco, filtro).length;
    if (lista.length) nodo(panel,'p', puntos === lista.length ? 'Has acertado toda la serie.' : 'Las preguntas falladas quedan guardadas para el repaso.');
    const opciones = nodo(panel,'div','','exam-actions');
    if (quedan) boton(opciones,filtro.repaso ? 'Seguir repasando' : 'Otra serie',()=>empezar(filtro));
    else boton(opciones,'Elegir materia',volver);
    if (filtro.repaso && !quedan && lista.length) nodo(panel,'p','Has completado el repaso de esta selección.');
    if (filtro.modelo) enlace(opciones,'Volver al resultado','../examenes-per/?modelo='+encodeURIComponent(filtro.modelo));
    else enlace(opciones,'Hacer un simulacro →','../examenes-per/');
    enfocar(h);
  }
  function mostrar(i) {
    if (i === lista.length) return final();
    cabecera();
    const {q,examen} = lista[i];
    const progreso = nodo(panel,'progress','');
    progreso.max = lista.length;
    progreso.value = i+1;
    progreso.setAttribute('aria-label','Pregunta actual');
    nodo(panel,'p',(i+1)+' de '+lista.length+' · '+q.bloque,'practice-meta');
    const h = nodo(panel,'h2',q.enunciado);
    const refs = nodo(panel,'div','','practice-refs');
    const pdf = examen.fuente.cuadernillo.split('#')[0] + (q.pagina ? '#page='+q.pagina : '');
    enlace(refs, examen.titulo + ' · Pregunta ' + q.numero + ' ↗',pdf).target = '_blank';
    if (examen.fuente.provisional) nodo(refs,'span','Plantilla provisional');
    if (q.numero >= 42) enlace(refs,'Abrir carta en modo papel ↗','../carta/#papel').target = '_blank';
    for (const m of examen.materiales || []) {
      if (!m.preguntas.includes(q.numero)) continue;
      if (m.datos_para_resolver) nodo(refs,'p',m.datos_para_resolver);
      if (m.url) enlace(refs,m.nombre+' ↗',m.url).target = '_blank';
    }
    const choices = nodo(panel,'div','','practice-choices');
    const feedback = nodo(panel,'div','','practice-feedback');
    const actions = nodo(panel,'div','','exam-actions');
    function corregir(n) {
      const bien = n === q.respuesta_correcta;
      if (bien) puntos++;
      registro[q.id] = {fecha:Date.now(),acierto:bien};
      try { localStorage.setItem(clave,JSON.stringify(registro)); }
      catch { aviso.textContent = 'Solo se conserva el progreso mientras la página siga abierta.'; }
      actualizar();
      [...choices.children].forEach((button,j) => {
        button.disabled = true;
        if (j === q.respuesta_correcta) button.classList.add('correct');
        else if (j === n) button.classList.add('wrong');
      });
      const msg = bien ? '¡Correcto!' : 'Has marcado '+ 'ABCD'[n] + '. La correcta es la ' + 'ABCD'[q.respuesta_correcta] + '.';
      nodo(feedback,'strong',msg);
      nodo(feedback,'p',q.explicacion);
      boton(actions,i+1 === lista.length ? 'Ver resultado' : 'Siguiente pregunta →',()=>mostrar(i+1));
      const tema = materias.findIndex(([nombre])=>nombre===q.bloque)+1;
      enlace(actions,'Consultar teoría ↗','../temario-per/#tema-'+tema).target = '_blank';
      enfocar(feedback);
    }
    q.opciones.forEach((opcion,n)=>boton(choices,'ABCD'[n]+'. '+opcion,()=>corregir(n),''));
    enfocar(panel);
  }
  mostrar(0);
}
try {
  const res = await fetch('../data/examenes-per.json');
  if (!res.ok) throw new Error();
  examenes = (await res.json()).examenes;
  for (const lugar of new Set(examenes.map(e => e.lugar))) zona.add(new Option(lugar,lugar));
  zona.onchange = actualizar;
  document.querySelector('#mezcla').onclick = () => empezar({zona:zona.value});
  repaso.onclick = () => empezar({repaso:true,zona:zona.value});
  document.querySelectorAll('[data-materia]').forEach((fila,i) => {
    fila.querySelector('button').onclick = () => empezar({tema:materias[i][0],zona:zona.value});
  });
  actualizar();
  aviso.textContent = '';
  const params = new URLSearchParams(location.search);
  const tema = materias[Number(params.get('tema'))-1]?.[0];
  const modelo = params.get('modelo');
  if (tema) empezar({tema});
  else if (params.has('repaso')) empezar({repaso:true,modelo});
  function sincronizar() {
    Object.assign(registro,leer(clave));
    actualizar();
  }
  window.addEventListener('pageshow',sincronizar);
  window.addEventListener('storage',sincronizar);
} catch {
  aviso.textContent = 'No se pudieron cargar las preguntas. Recarga la página o consulta el temario para seguir estudiando.';
}
