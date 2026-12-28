'use strict';

document.addEventListener('DOMContentLoaded', () => {
  const creditForm = document.getElementById('credit-form');
  if (creditForm) {
    creditForm.addEventListener('submit', (event) => {
      event.preventDefault();
      const hours = Number(document.getElementById('remaining-hours').value);
      const semesters = Number(document.getElementById('semesters').value);
      const error = document.getElementById('credit-error');
      const result = document.getElementById('credit-result');
      error.textContent = '';
      result.textContent = '';

      if (!Number.isFinite(hours) || !Number.isInteger(hours) || hours <= 0) {
        error.textContent = 'Please enter a positive whole number of remaining credit hours.';
        return;
      }
      if (!Number.isFinite(semesters) || !Number.isInteger(semesters) || semesters <= 0) {
        error.textContent = 'Please enter a positive whole number of semesters.';
        return;
      }
      result.textContent = `You need an average of ${(hours / semesters).toFixed(1)} credit hours per semester.`;
    });
  }

  const studyForm = document.getElementById('study-form');
  if (studyForm) {
    studyForm.addEventListener('submit', (event) => {
      event.preventDefault();
      const days = Number(document.getElementById('study-days').value);
      const dailyHours = Number(document.getElementById('daily-hours').value);
      const error = document.getElementById('study-error');
      const result = document.getElementById('study-result');
      error.textContent = '';
      result.textContent = '';

      if (!Number.isInteger(days) || days < 1 || days > 7) {
        error.textContent = 'Please enter a number of study days from 1 to 7.';
        return;
      }
      if (!Number.isFinite(dailyHours) || dailyHours <= 0 || dailyHours > 24) {
        error.textContent = 'Please enter a daily study time greater than 0 and no more than 24 hours.';
        return;
      }
      result.textContent = `Your estimated weekly study time is ${(days * dailyHours).toFixed(1)} hours.`;
    });
  }

  const checklist = document.getElementById('cv-checklist');
  if (checklist) {
    const boxes = Array.from(checklist.querySelectorAll('input[type="checkbox"]'));
    const count = document.getElementById('cv-count');
    const progress = document.getElementById('cv-progress');
    const fill = document.getElementById('cv-progress-fill');
    const complete = document.getElementById('cv-complete');
    const reset = document.getElementById('reset-cv');

    const updateProgress = () => {
      const done = boxes.filter((box) => box.checked).length;
      count.textContent = `${done} of ${boxes.length} completed`;
      progress.setAttribute('aria-valuenow', String(done));
      fill.style.width = `${(done / boxes.length) * 100}%`;
      complete.textContent = done === boxes.length ? 'Great work! Your checklist is complete.' : '';
    };

    boxes.forEach((box) => box.addEventListener('change', updateProgress));
    reset.addEventListener('click', () => {
      boxes.forEach((box) => { box.checked = false; });
      updateProgress();
    });
    updateProgress();
  }
});
