const form = document.getElementById('score-check');
const output = form.querySelector('output');
form.addEventListener('input', () => { output.value = ''; });
form.addEventListener('submit', event => {
  event.preventDefault();
  const inputs = [...form.querySelectorAll('input')];
  const hits = 45 - inputs.reduce((sum, field) => sum + field.valueAsNumber, 0);
  const reasons = [];
  if (hits < 32) reasons.push('necesitas al menos 32 aciertos');
  if (form.elements.balizas.valueAsNumber > 2) reasons.push('superas los 2 fallos de balizamiento');
  if (form.elements.ripa.valueAsNumber > 5) reasons.push('superas los 5 fallos de RIPA');
  if (form.elements.carta.valueAsNumber > 2) reasons.push('superas los 2 fallos de carta');
  output.value = (reasons.length ? 'Suspenso' : 'Aprobado') + ' · ' + hits + ' de 45. ' +
    (reasons.length ? 'Revisa el resultado porque ' + reasons.join(' y ') + '.' : 'Cumples los tres límites por materia.');
});
