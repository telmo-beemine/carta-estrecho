(() => {
  const prefix = 'cartaEstrechoPY.tests.v1.';
  try {
    const last = JSON.parse(localStorage.getItem(prefix + 'reciente'));
    if (!last) return;
    const session = JSON.parse(localStorage.getItem(prefix + last.key));
    if (!session || session.finished || !Object.keys(session.answers).length) return;
    const params = new URLSearchParams({
      convocatoria: last.exam, materia: last.subject, modo: last.study ? 'estudio' : 'examen'
    });
    const resume = document.getElementById('continuar');
    resume.href = 'test.html?' + params;
    resume.textContent = 'Continuar mi intento · ' + last.title;
    resume.hidden = false;
  } catch { /* The catalogue also works with browser storage disabled. */ }
})();
