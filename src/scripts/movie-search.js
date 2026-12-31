// Vite uses / in dev and /Cinema-website/ on GitHub Pages.
const moviesUrl = `${import.meta.env.BASE_URL}data/movies.json`;
const posterFolder = `${import.meta.env.BASE_URL}assets/images/movies/`;

async function fetchMovies() {
  const response = await fetch(moviesUrl);

  if (!response.ok) {
    throw new Error(`Could not load movies: HTTP ${response.status}`);
  }

  const data = await response.json();

  if (!Array.isArray(data.movies)) {
    throw new Error('Movie data is missing a movies list.');
  }

  // Skip a broken row so one bad movie does not stop the search.
  return data.movies.filter(
    (movie) =>
      movie &&
      Number.isInteger(movie.id) &&
      typeof movie.title === 'string' &&
      movie.title.trim() !== ''
  );
}

function filterMoviesByTitle(movies, query) {
  // Only the title is searched.
  const needle = query.trim().toLowerCase();

  return movies.filter((movie) => movie.title.toLowerCase().includes(needle));
}

function createSearchResult(movie) {
  const item = document.createElement('li');
  item.className = 'header-search-result';

  const poster = document.createElement('img');
  poster.className = 'header-search-poster';
  // poster_url in the JSON points to a folder that does not exist.
  poster.src = `${posterFolder}${movie.id}.png`;
  poster.alt = '';

  const text = document.createElement('div');
  const title = document.createElement('p');
  title.className = 'header-search-title';
  title.textContent = movie.title;
  text.append(title);

  const meta = [];

  if (Number.isInteger(movie.release_year)) {
    meta.push(String(movie.release_year));
  }

  if (Array.isArray(movie.genres)) {
    const genres = movie.genres.filter((genre) => typeof genre === 'string' && genre.trim() !== '');
    if (genres.length > 0) {
      meta.push(genres.join(', '));
    }
  }

  if (meta.length > 0) {
    const details = document.createElement('p');
    details.className = 'header-search-year';
    details.textContent = meta.join(' · ');
    text.append(details);
  }

  item.append(poster, text);
  return item;
}

function clearResults(results, emptyMessage) {
  results.replaceChildren();
  results.hidden = true;
  emptyMessage.hidden = true;
}

function renderMatches(results, emptyMessage, movies, query) {
  // Leave the list empty until someone actually types.
  if (query.trim() === '') {
    clearResults(results, emptyMessage);
    return;
  }

  const matches = filterMoviesByTitle(movies, query);
  results.replaceChildren();

  matches.forEach((movie) => {
    results.append(createSearchResult(movie));
  });

  const hasMatches = matches.length > 0;
  results.hidden = !hasMatches;
  emptyMessage.hidden = hasMatches;
}

export function initMovieSearch() {
  const searchButton = document.querySelector('.search-button');
  const panel = document.querySelector('#header-search-panel');
  const input = document.querySelector('#movie-search');
  const results = document.querySelector('#movie-search-results');
  const emptyMessage = document.querySelector('#movie-search-empty');

  if (!searchButton || !panel || !input || !results || !emptyMessage) {
    return;
  }

  let movies = [];
  let moviesReady = null;

  function loadMovies() {
    if (!moviesReady) {
      moviesReady = fetchMovies()
        .then((loadedMovies) => {
          movies = loadedMovies;
        })
        .catch(() => {
          movies = [];
        });
    }

    return moviesReady;
  }

  function setOpen(isOpen) {
    panel.hidden = !isOpen;
    searchButton.setAttribute('aria-expanded', String(isOpen));

    if (isOpen) {
      loadMovies();
      input.focus();
      return;
    }

    input.value = '';
    clearResults(results, emptyMessage);
  }

  searchButton.addEventListener('click', () => {
    const isOpen = searchButton.getAttribute('aria-expanded') === 'true';
    setOpen(!isOpen);
  });

  panel.addEventListener('submit', (event) => {
    event.preventDefault();
  });

  input.addEventListener('input', async () => {
    await loadMovies();
    renderMatches(results, emptyMessage, movies, input.value);
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && searchButton.getAttribute('aria-expanded') === 'true') {
      setOpen(false);
      searchButton.focus();
    }
  });

  document.addEventListener('click', (event) => {
    if (
      searchButton.getAttribute('aria-expanded') === 'true' &&
      !(event.target instanceof Element && event.target.closest('.header-search'))
    ) {
      setOpen(false);
    }
  });
}
