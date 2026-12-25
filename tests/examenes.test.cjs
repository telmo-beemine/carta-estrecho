const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const dir = path.join(__dirname, '../examenes-patron-de-yate');
const exams = require('../examenes-patron-de-yate/banco.json');
const questions = exams.flatMap(ex => ex.qs.map(q => ({...q, exam: ex.id, id: ex.id + '.' + q.n})));
const model = import('../examenes-patron-de-yate/motor.js');

test('each catalogue route has a complete booklet and local figures', () => {
  const html = fs.readFileSync(path.join(dir, 'index.html'), 'utf8');
  assert.equal(new Set(questions.map(q => q.id)).size, questions.length);
  for (const ex of exams) {
    assert.ok(html.includes('test.html?convocatoria=' + ex.id + '"'));
    for (const s of 'SMNC') assert.equal(ex.qs.filter(q => q.s === s).length, 10);
    for (const q of ex.qs) {
      assert.equal(q.o.length, 4);
      assert.match(q.a, /^[A-D]$/);
      assert.ok(q.t && q.x);
      if (q.img) assert.ok(q.alt && fs.existsSync(path.join(dir, q.img)));
    }
  }
});

test('balanced random tests and review sets respect the selected subject', async () => {
  const { selectQuestions } = await model;
  const mixed = selectQuestions(questions, 'aleatorio', 'todas');
  assert.equal(new Set(mixed.map(q => q.id)).size, 40);
  for (const s of 'SMNC') assert.equal(mixed.filter(q => q.s === s).length, 10);
  const review = selectQuestions(questions, 'fallos', 'C', id => id.startsWith('murcia.'));
  assert.ok(review.length && review.every(q => q.s === 'C' && !q.an && q.exam === 'murcia'));
});

test('blank, annulled and wrong answers remain distinct in scoring', async () => {
  const { score } = await model;
  const list = questions.filter(q => q.exam === 'murcia');
  const stats = score(list, {}, false);
  assert.equal(stats.points, 3);
  assert.equal(stats.blank, 37);
  assert.equal(stats.correct, 0);
  assert.equal(stats.passed, false);
  assert.equal(score(list.slice(0, 10), {}, false).passed, null);
  const answers = Object.fromEntries(list.filter(q => q.s !== 'N').map(q => [q.id, q.a]));
  assert.equal(score(list, answers, false).passed, false);
  const partial = Object.fromEntries(list.filter(q => q.s !== 'S').map(q => [q.id, q.a]));
  assert.equal(score(list, partial, false).passed, true);
  assert.equal(score(list, partial, true).passed, false);
});
