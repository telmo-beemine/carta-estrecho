const test = require('node:test');
const assert = require('node:assert/strict');
const { examenes: [examen] } = require('../data/examenes-per.json');
const motor = import('../examenes-per/motor.js');
const preguntas = examen.preguntas;
const correctas = Object.fromEntries(preguntas.map(q => [q.id, q.respuesta_correcta]));

function conErrores(lista) {
  const respuestas = { ...correctas };
  for (const q of lista) respuestas[q.id] = (q.respuesta_correcta + 1) % 4;
  return respuestas;
}

test('el test 01 reproduce las 45 claves de la plantilla DGMM y tiene explicaciones', async () => {
  const { corregirPER } = await motor;
  const plantilla = 'BBBAC BAABC DACAC ABA CA AACAB BDCDC BCBBC CCCAB ABADB'.replaceAll(' ', '');
  assert.equal(preguntas.map(q => 'ABCD'[q.respuesta_correcta]).join(''), plantilla);
  preguntas.forEach((q, i) => {
    assert.equal(q.numero, i + 1);
    assert.ok(q.enunciado.trim() && q.explicacion.trim());
    assert.equal(new Set(q.opciones).size, 4);
    assert.ok(q.opciones.every(o => o.trim()));
  });
  const pleno = corregirPER({ ...examen, preguntas: [...preguntas].reverse() }, correctas);
  assert.equal(pleno.aciertos, 45);
  assert.equal(pleno.aprobado, true);
});

test('32 aciertos aprueban y 31 suspenden con las materias eliminatorias perfectas', async () => {
  const { corregirPER } = await motor;
  const generales = preguntas.filter(q => !['Balizamiento', 'RIPA', 'Carta náutica'].includes(q.bloque));
  for (const fallos of [13, 14]) {
    const r = corregirPER(examen, conErrores(generales.slice(0, fallos)));
    assert.equal(r.aciertos, 45 - fallos);
    assert.equal(r.fallos, fallos);
    assert.equal(r.aprobado, fallos === 13);
  }
});

for (const [bloque, limite] of [['Balizamiento', 2], ['RIPA', 5], ['Carta náutica', 2]]) {
  test('el límite de ' + bloque + ' se aplica también con respuestas en blanco', async () => {
    const { corregirPER } = await motor;
    const filas = preguntas.filter(q => q.bloque === bloque);
    const respuestas = conErrores(filas.slice(0, limite));
    assert.equal(corregirPER(examen, respuestas).aprobado, true);
    delete respuestas[filas[limite].id];
    const r = corregirPER(examen, respuestas);
    assert.equal(r.aprobado, false);
    assert.equal(r.enBlanco, 1);
    assert.equal(r.errores, limite);
    assert.equal(r.porBloque[bloque].fallos, limite + 1);
    assert.ok(r.motivos.some(motivo => motivo.includes(bloque)));
  });
}

test('distingue la opción cero, los blancos y los datos inválidos', async () => {
  const { corregirPER } = await motor;
  const primeraA = preguntas.find(q => q.respuesta_correcta === 0);
  const r = corregirPER(examen, { [primeraA.id]: 0, [preguntas[0].id]: null });
  assert.equal(r.enBlanco, 44);
  assert.equal(r.aciertos, 1);
  assert.equal(r.errores, 0);
  assert.equal(r.motivos.length, 4);
  assert.throws(() => corregirPER(examen, { [primeraA.id]: '0' }));
  assert.throws(() => corregirPER(examen, { desconocida: 0 }));
  assert.throws(() => corregirPER({ preguntas: preguntas.slice(1) }));
  assert.throws(() => corregirPER({ preguntas: [preguntas[1], ...preguntas.slice(1)] }));
  assert.throws(() => corregirPER({ preguntas: [{ ...preguntas[0], bloque: 'RIPA' }, ...preguntas.slice(1)] }));
});

test('todos los exámenes del banco sirven para un intento completo e identificable', async () => {
  const { corregirPER } = await motor;
  const { examenes } = require('../data/examenes-per.json');
  assert.ok(examenes.length >= 2);
  assert.equal(new Set(examenes.map(e => e.id)).size, examenes.length);
  const ids = new Set();
  for (const e of examenes) {
    for (const q of e.preguntas) {
      assert.ok(!ids.has(q.id) && q.enunciado.trim() && q.explicacion.trim());
      ids.add(q.id);
      assert.equal(new Set(q.opciones).size, 4);
    }
    const pleno = Object.fromEntries(e.preguntas.map(q => [q.id, q.respuesta_correcta]));
    assert.equal(corregirPER(e, pleno).aciertos, 45);
  }
  const noviembre = examenes.find(e => e.id === 'per-dgmm-madrid-2026-11-01');
  assert.equal(noviembre.preguntas.map(q => 'ABCD'[q.respuesta_correcta]).join(''),
    'BDDA BBA DDC BB DBCBA BBA CCBBB CB DB CBB BCBC ACBD DDD BD'.replaceAll(' ', ''));
});
