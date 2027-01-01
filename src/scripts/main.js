// Styles are linked in index.html so the page is not unstyled before this file runs.
import { initLanguageSwitcher } from './language-switcher.js';
import { initDateFilter } from './date-filter.js';
import { initMobileMenu } from './mobile-menu.js';
import { initMovieSearch } from './movie-search.js';

initLanguageSwitcher();
initMobileMenu();
initMovieSearch();
initDateFilter();
