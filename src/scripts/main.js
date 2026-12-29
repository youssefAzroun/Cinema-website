import '../styles/main.scss';
import { initMobileMenu } from './mobile-menu.js';
import { showMoviesNow } from './show-movies-now.js';

initMobileMenu();

window.addEventListener('DOMContentLoaded', showMoviesNow);