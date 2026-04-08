(function () {
  const quizToggles = document.querySelectorAll('.quiz-toggle');
  quizToggles.forEach((btn) => {
    btn.addEventListener('click', () => {
      const answer = btn.nextElementSibling;
      if (!(answer instanceof HTMLElement)) return;
      const isHidden = answer.hasAttribute('hidden');
      if (isHidden) {
        answer.removeAttribute('hidden');
        btn.textContent = '收起答案';
      } else {
        answer.setAttribute('hidden', '');
        btn.textContent = '查看答案';
      }
    });
  });
})();
