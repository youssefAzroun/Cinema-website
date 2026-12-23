const openLabel = 'Öppna meny';
const closeLabel = 'Stäng meny';

function setMenuOpen(menuButton, mainNav, isOpen) {
  mainNav.classList.toggle('is-open', isOpen);
  menuButton.classList.toggle('is-open', isOpen);
  menuButton.setAttribute('aria-expanded', String(isOpen));
  menuButton.setAttribute('aria-label', isOpen ? closeLabel : openLabel);
  document.body.classList.toggle('menu-open', isOpen);
}

export function initMobileMenu({
  menuButton = document.querySelector('.menu-button'),
  mainNav = document.querySelector('#main-nav'),
} = {}) {
  if (!menuButton || !mainNav) {
    return;
  }

  setMenuOpen(menuButton, mainNav, false);

  menuButton.addEventListener('click', () => {
    const isOpen = menuButton.getAttribute('aria-expanded') === 'true';
    setMenuOpen(menuButton, mainNav, !isOpen);
  });

  mainNav.addEventListener('click', (event) => {
    if (event.target.closest('a')) {
      setMenuOpen(menuButton, mainNav, false);
    }
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && menuButton.getAttribute('aria-expanded') === 'true') {
      setMenuOpen(menuButton, mainNav, false);
      menuButton.focus();
    }
  });
}
