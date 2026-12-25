/* Each attempt keeps its question order, including random and review sessions. */
export const subjects = { S: 'Seguridad en la mar', M: 'Meteorología', N: 'Teoría de navegación', C: 'Carta de navegación' };
export const letters = 'ABCD';

export function sample(items, count) {
  const shuffled = [...items];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled.slice(0, count);
}

export function selectQuestions(bank, exam, subject, missed) {
  const matches = bank.filter(q => subject === 'todas' || q.s === subject);
  if (exam === 'fallos') return matches.filter(q => missed(q.id) && !q.an);
  if (exam === 'aleatorio') {
    return Object.keys(subjects).flatMap(s => sample(matches.filter(q => q.s === s), 10));
  }
  return matches.filter(q => q.exam === exam);
}

export function score(questions, answers, catalan) {
  const errors = {}, totals = {};
  let annulled = 0, correct = 0, blank = 0;
  for (const q of questions) {
    totals[q.s] = (totals[q.s] || 0) + 1;
    errors[q.s] ??= 0;
    if (q.an) annulled++;
    else if (answers[q.id] === q.a) correct++;
    else {
      errors[q.s]++;
      if (!answers[q.id]) blank++;
    }
  }
  const points = correct + annulled;
  const full = Object.keys(subjects).every(s => totals[s] === 10);
  const navigation = errors.N <= 5 && errors.C <= 3;
  const general = errors.S <= 5 && errors.M <= 5;
  return {points, correct, blank, annulled, totals, errors, navigation, general,
    passed: full ? points >= 28 && navigation && (!catalan || general) : null};
}
