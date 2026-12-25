document.querySelectorAll('[data-exercise]').forEach(exercise => {
  const options = exercise.querySelectorAll('button[data-feedback]');
  const status = exercise.querySelector('.answer-status');
  options.forEach(option => option.addEventListener('click', () => {
    options.forEach(item => item.setAttribute('aria-pressed', String(item === option)));
    status.dataset.correct = String(option.hasAttribute('data-correct'));
    status.textContent = option.dataset.feedback;
  }));
});

const quizScore = document.getElementById('quiz-score');
if (quizScore) {
  const questions = [...document.querySelectorAll('[data-exercise]')];
  for (const question of questions) {
    question.addEventListener('click', event => {
      if (!event.target.closest('button[data-feedback]')) return;
      const selected = document.querySelectorAll('[data-exercise] button[aria-pressed="true"]');
      const correct = [...selected].filter(button => button.hasAttribute('data-correct')).length;
      quizScore.textContent = selected.length + ' de ' + questions.length + ' respondidas · ' + correct + ' correctas';
    });
  }
}

const review = document.getElementById('quiz-review');
if (review) {
  const subjects = [...document.querySelectorAll('[data-exercise]')];
  for (const section of subjects) {
    section.addEventListener('click', event => {
      if (!event.target.closest('button[data-feedback]')) return;
      review.replaceChildren();
      const missed = subjects.filter(s => s.querySelector('button[aria-pressed=true]:not([data-correct])'));
      if (!missed.length) return;
      const title = document.createElement('h2');
      title.textContent = 'Refuerza estas materias';
      const links = document.createElement('div');
      links.className = 'subject-links';
      for (const item of missed) {
        const a = document.createElement('a');
        a.href = '../practicar-per/?tema=' + (subjects.indexOf(item)+1);
        a.textContent = item.querySelector('h2').textContent + ' →';
        links.append(a);
      }
      review.append(title,links);
    });
  }
}
