import '../styles/main.scss';
import { loadTexts } from './i18n.js';
import { initMobileMenu } from './mobile-menu.js';
import { initMovieSearch } from './movie-search.js';
import { renderNotFound } from '../components/notFound/notFound.js';

loadTexts();
initMobileMenu();
initMovieSearch();

const homeMarkup = document.body.innerHTML;

const pages = [
  { path: '/' },
  { path: '#startsida' },
];

function showHome() {
  document.body.innerHTML = homeMarkup;
  document.body.classList.remove('is-404');
  document.title = 'Startsida';
}

function render() {
  const hash = window.location.hash.replace('#', '');
  const key = hash === '' ? '/' : `#${hash}`;

  if (pages.some((page) => page.path === key)) showHome();
  else renderNotFound({ onHome: showHome });
}

window.addEventListener('hashchange', render);
render();



