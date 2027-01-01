// Styles are linked in index.html so the page is not unstyled before this file runs.
import { loadTexts } from './i18n.js';
import { initDateFilter } from './date-filter.js';
import { initMobileMenu } from './mobile-menu.js';
import { initMovieSearch } from './movie-search.js';

loadTexts();
initMobileMenu();
initMovieSearch();
initDateFilter();
