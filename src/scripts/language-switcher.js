// Lets the visitor switch the site language (SV/EN/FR) and remembers the choice.
import { loadTexts } from './i18n.js';

const storageKey = 'language';
const languages = ['sv', 'en', 'fr'];
const defaultLanguage = 'sv';

// localStorage can be blocked (like private mode), so fall back to Swedish.
function getSavedLanguage() {
  try {
    const saved = localStorage.getItem(storageKey);
    return languages.includes(saved) ? saved : defaultLanguage;
  } catch {
    return defaultLanguage;
  }
}

function saveLanguage(lang) {
  try {
    localStorage.setItem(storageKey, lang);
  } catch {
    // Not saved, but the switch still works for this visit.
  }
}

// Marks the chosen language so screen readers announce it as current.
function markActive(links, lang) {
  links.forEach((link) => {
    if (link.lang === lang) {
      link.setAttribute('aria-current', 'true');
    } else {
      link.removeAttribute('aria-current');
    }
  });
}

async function switchLanguage(links, lang) {
  const loaded = await loadTexts(lang);
  // Only update the switcher if the texts were actually loaded.
  if (loaded) {
    markActive(links, lang);
    saveLanguage(lang);
  }
}

export function initLanguageSwitcher() {
  const switcher = document.querySelector('.language-switcher');
  if (!switcher) {
    return;
  }

  const links = [...switcher.querySelectorAll('a[lang]')];

  links.forEach((link) => {
    link.addEventListener('click', (event) => {
      event.preventDefault();
      switchLanguage(links, link.lang);
    });
  });

  switchLanguage(links, getSavedLanguage());
}
