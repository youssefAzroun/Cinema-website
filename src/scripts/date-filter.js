import { showMoviesNow } from './show-movies-now.js';

const dateButtons = document.querySelectorAll('.now-showing-button');

dateButtons.forEach(button => {
  button.addEventListener('click', () => {
    dateButtons.forEach(dateSelection => {
      if (dateSelection === button) {
        dateSelection.setAttribute('aria-pressed', 'true');
        } else {
          dateSelection.setAttribute('aria-pressed', 'false');
      }
    });
  });
});
