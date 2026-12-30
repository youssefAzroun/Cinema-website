import { showMoviesNow } from './show-movies-now.js';

function getWeekday(date) {
  const day = new Date(`${date}T12:00:00`);
  return day.toLocaleDateString('en-US', { weekday: 'long' }).toLowerCase();
}

function isShowing(screening, date) {
  return (
    date >= screening.valid_from &&
    date <= screening.valid_to &&
    screening.weekdays.includes(getWeekday(date))
  );
}

export async function initDateFilter() {
  const movies = await showMoviesNow();

  if (!movies) {
    document.getElementById('movie-card-container').textContent =
      'Filmerna kunde inte laddas just nu.';
    return;
  }

  const cards = document.querySelectorAll('#movie-card-container .movie-card');
  const buttons = document.querySelectorAll('.now-showing-button');

  function filterBy(button) {
    buttons.forEach((dateSelection) => {
      if (dateSelection === button) {
        dateSelection.setAttribute('aria-pressed', 'true');
      } else {
        dateSelection.setAttribute('aria-pressed', 'false');
      }
    });

    const date = button.dataset.date;

    movies.forEach((movie, index) => {
      const card = cards[index];
      const todays = movie.screenings.filter((screening) => isShowing(screening, date));
      if (todays.length === 0) {
        card.style.display = 'none';
      } else {
        card.style.display = '';
      }

      const timeSlot = card.querySelector('.movie-card-time-slot');

      if (todays.length > 0) {
        timeSlot.textContent = `${button.textContent.trim()}, kl ${todays[0].start_time}`;
      }
    });
  }
  for (const button of buttons) {
    button.addEventListener('click', () => filterBy(button));
  }
  filterBy(buttons[0]);
}
