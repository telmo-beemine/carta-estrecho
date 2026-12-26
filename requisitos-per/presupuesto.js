const form = document.querySelector('#budget');
const money = new Intl.NumberFormat('es-ES', {style:'currency',currency:'EUR'});
const output = form.querySelector('output');
function subtotal() {
  const values = [...form.querySelectorAll('input')].filter(input => input.value !== '');
  if (!form.checkValidity()) {
    output.value = 'Usa importes positivos o cero con un máximo de dos decimales.';
    return;
  }
  const cents = values.reduce((total,input)=>total + Math.round(input.valueAsNumber * 100),0);
  output.value = values.length ? 'Subtotal de ' + values.length + ' de 6 conceptos · ' + money.format(cents / 100)
    : 'Introduce los importes que conozcas.';
}
form.addEventListener('input',subtotal);
form.addEventListener('reset',()=>queueMicrotask(subtotal));
form.addEventListener('submit',e=>e.preventDefault());
window.addEventListener('pageshow',subtotal);
