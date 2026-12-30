import '../styles/main.scss';
import { loadTexts } from './i18n.js';
import { initDateFilter } from './date-filter.js';
import { initMobileMenu } from './mobile-menu.js';
import { initMovieSearch } from './movie-search.js';

loadTexts();
initMobileMenu();
initMovieSearch();
initDateFilter();
