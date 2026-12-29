import '../styles/main.scss';
import './date-filter.js';
import { initMobileMenu } from './mobile-menu.js';
import { showMoviesNow } from './show-movies-now.js';


initMobileMenu();

window.addEventListener('DOMContentLoaded', showMoviesNow);
