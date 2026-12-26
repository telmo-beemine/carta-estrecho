const root = document.querySelector('#hoja');
function element(tag, text, parent = root) {
  const node = document.createElement(tag);
  node.textContent = text;
  parent.append(node);
  return node;
}
function source(parent, label, url) {
  const a = element('a', label, parent);
  a.href = url;
  a.target = '_blank';
  a.rel = 'noopener';
  return a;
}
function show(doc) {
  const back = document.querySelector('#volver');
  back.href = './?zona=' + encodeURIComponent(doc.lugar);
  back.textContent = '← Exámenes PER · ' + doc.lugar;
  root.replaceChildren();
  document.title = doc.titulo + ' · Hoja de práctica PER | Cursos de Barco';
  element('h1', doc.titulo);
  element('p', doc.resuelto ? 'El documento oficial incluye las respuestas. Utiliza esta hoja para llevar la cuenta de tus aciertos.' : 'Abre el cuadernillo en otra pestaña. Lee cada pregunta y marca aquí la opción que elijas.');
  const links = element('nav','');
  source(links, doc.resuelto ? 'Abrir PDF resuelto ↗' : 'Abrir cuadernillo oficial ↗', doc.cuadernillo).className = 'button';
  if (!doc.resuelto) source(links, 'Consultar plantilla oficial ↗', doc.plantilla);
  if (doc.nota) element('p', doc.nota).className = 'per-source';
  if (doc.acuerdo) source(root, 'Leer la rectificación del tribunal ↗', doc.acuerdo);
  const storageKey = 'cartaEstrechoPER.hoja.' + doc.id;
  let previous;
  try { previous = JSON.parse(localStorage.getItem(storageKey)); } catch {}
  const answers = Array.from({length:45}, (_,i) => /^[ABCD]$/.test(previous?.[i]) ? previous[i] : '');
  const form = element('form', '');
  const progress = element('p','',form);
  const update = () => { progress.textContent = answers.filter(Boolean).length + ' de 45 respondidas'; };
  update();
  const grid = element('div','',form);
  grid.className = 'booklet-grid';
  const fields = Array.from(doc.clave, (key,i) => {
    const label = element('label','',grid);
    element('span','Pregunta ' + (i+1),label);
    const select = element('select','',label);
    for (const letter of ['', 'A','B','C','D']) {
      const opt = element('option',letter || 'En blanco',select);
      opt.value = letter;
    }
    select.value = answers[i];
    select.onchange = () => {
      answers[i] = select.value;
      try { localStorage.setItem(storageKey,JSON.stringify(answers)); } catch {}
      update(); clearResults();
    };
    return element('small','',label);
  });
  const submit = element('button','Corregir mis respuestas',form);
  submit.className = 'button';
  const result = element('p','',form);
  result.setAttribute('role','status');
  function clearResults() {
    result.textContent = '';
    for (const field of fields) field.textContent = '';
  }
  form.onsubmit = event => {
    event.preventDefault();
    let hits=0, errors=0, blank=0, special=0;
    Array.from(doc.clave).forEach((key,i) => {
      if (key.length > 1) { special++; fields[i].textContent='Criterio especial · fuera del recuento'; }
      else if (!answers[i]) { blank++; fields[i].textContent='En blanco · solución '+key; }
      else if (answers[i] === key) { hits++; fields[i].textContent='Correcta'; }
      else { errors++; fields[i].textContent='Incorrecta · solución '+key; }
    });
    const correctas = hits === 1 ? '1 acierto' : hits + ' aciertos';
    const incorrectas = errors === 1 ? '1 error' : errors + ' errores';
    result.textContent = correctas+' · '+incorrectas+' · '+blank+' en blanco'+(special?' · '+special+' fuera del recuento':'');
    result.scrollIntoView({block:'nearest'});
  };
}
try {
  const response = await fetch('cuadernillos.json');
  if (!response.ok) throw new Error();
  const doc = (await response.json()).find(item=>item.id===new URLSearchParams(location.search).get('id'));
  if (!doc) throw new Error();
  show(doc);
} catch {
  root.replaceChildren();
  element('h1','Cuadernillo no disponible');
  element('p','Vuelve al catálogo para elegir una convocatoria.');
}
