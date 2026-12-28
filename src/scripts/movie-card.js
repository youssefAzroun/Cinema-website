export async function movieCards () {
  const container = document.getElementById('movie-card-container');
  
  try {
    const response = await fetch('/dist/data/movies.json');

      if (!response) {
        throw new Error(`Kunde inte hämta filmer: ${response.status}`);
      }

      const data = await response.json();

      container.innerHTML = data.movies.map(movie => `
          <article class="movie-card">
            <img class="movie-card-image" src="/assets/images/pizza-oven.webp">
            <h3 class="movie-card-header">
              <span class="movie-card-title-year">${movie.title} (${movie.release_year})</span>
              <span class="movie-card-title-duration">${movie.duration_minutes}min</span>
            </h3>
            <p class="movie-card-description">${movie.description}</p>
            <p class="movie-card-time-slot">Torsdag 17/12,  kl 18:00</p>
            <button class="movie-card-button" type="button">Boka Biljetter</button>
          </article>
        `).join('');

  } catch (error) {
    console.error(error);
  }
}