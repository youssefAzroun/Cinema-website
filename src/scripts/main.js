import '../styles/main.scss';
import { initMobileMenu } from './mobile-menu.js';
import { movieCards } from './movie-card.js';

initMobileMenu();

window.addEventListener('DOMContentLoaded', movieCards);