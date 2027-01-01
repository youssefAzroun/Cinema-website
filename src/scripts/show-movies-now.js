function formatDuration(minutes) {
  const hours = Math.floor(minutes / 60);
  const remainingMinutes = minutes % 60;

  if (hours === 0) {
    return `${remainingMinutes}m`;
  }

  return `${hours}h ${remainingMinutes}m`;
}

function addScreenings(movies, screenings) {
  for (const movie of movies) {
    movie.screenings = [];

    for (const screening of screenings) {
      if (screening.movie_id === movie.id) {
        movie.screenings.push(screening);
      }
    }
  }
  return movies;
}

export async function showMoviesNow() {
  const container = document.getElementById('movie-card-container');
  const baseUrl = import.meta.env.BASE_URL;

  try {
    const [movieResponse, screeningResponse] = await Promise.all([
      fetch(`${baseUrl}data/movies.json`),
      fetch(`${baseUrl}data/screenings.json`),
    ]);

    if (!movieResponse.ok || !screeningResponse.ok) {
      throw new Error(`Kunde inte hämta json-data`);
    }

    const [movieData, screeningData] = await Promise.all([
      movieResponse.json(),
      screeningResponse.json(),
    ]);

    const joined = addScreenings(movieData.movies, screeningData.screenings);

    container.innerHTML = movieData.movies
      .map((movie) => {
        return `
        <article class="movie-card">
                    <img class="movie-card-image" src="${baseUrl}${movie.poster_url.slice(1)}" alt="Filmaffisch för ${movie.title}">
          <h3 class="movie-card-title">
            <span class="movie-card-title-year">${movie.title} (${movie.release_year})</span>
            <span class="movie-card-title-duration">${formatDuration(movie.duration_minutes)}</span>
          </h3>
          <p class="movie-card-description">${movie.description}</p>
          <p class="movie-card-time-slot"></p>
          <button class="movie-card-button" type="button">Boka Biljetter</button>
        </article>
      `;
      })
      .join('');
    return joined;
  } catch (error) {
    console.error(error);
  }
}
