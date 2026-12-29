function formatDuration(minutes) {
  const hours = Math.floor(minutes / 60);
  const remainingMinutes = minutes % 60;

  if (hours === 0) {
    return `${remainingMinutes}m`;
  }

  return `${hours}h ${remainingMinutes}m`;
}

export async function showMoviesNow () {
  const container = document.getElementById('movie-card-container');
  
  try {
    const [movieResponse, screeningResponse] = await Promise.all([
      fetch('/data/movies.json'),
      fetch('/data/screenings.json')
    ]); 

    if (!movieResponse.ok || !screeningResponse.ok) {
      throw new Error(`Kunde inte hämta json-data`);
    }

    const [movieData, screeningData] = await Promise.all([
      movieResponse.json(),
      screeningResponse.json()
    ]);

    container.innerHTML = movieData.movies.map(movie => {
      const screening = screeningData.screenings.find(
        item => item.movie_id === movie.id
      );

      return `
        <article class="movie-card">
          <img class="movie-card-image" src="${movie.poster_url}">
          <h3 class="movie-card-header">
            <span class="movie-card-title-year">${movie.title} (${movie.release_year})</span>
            <span class="movie-card-title-duration">${formatDuration(movie.duration_minutes)}</span>
          </h3>
          <p class="movie-card-description">${movie.description}</p>
          <p class="movie-card-time-slot">${/* placeholder weekday and 27/12 until you add real weekday and date with date filter */ screening.weekdays[0]} 27/12, kl ${screening.start_time}</p>
          <button class="movie-card-button" type="button">Boka Biljetter</button>
        </article>
      `;
    }).join('');
  } catch (error) {
    console.error(error);
  }
}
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
