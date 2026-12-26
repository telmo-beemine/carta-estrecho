const form = document.querySelector('#complementario');
const output = form.querySelector('output');
form.addEventListener('input', () => {output.value = '';});
form.addEventListener('submit', event => {
  event.preventDefault();
  const carta = form.elements.carta.valueAsNumber;
  const hits = 18 - carta - form.elements.otras.valueAsNumber;
  const reasons = [];
  if (hits < 15) reasons.push('necesitas 15 aciertos');
  if (carta > 2) reasons.push('excedes los dos fallos de carta');
  output.value = (reasons.length ? 'Suspenso' : 'Aprobado') + ' · ' + hits + ' de 18. ' +
    (reasons.length ? 'Revisa tu examen porque ' + reasons.join(' y ') + '.' : 'Cumples los dos requisitos.');
});
