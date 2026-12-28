// Loads site texts from JSON and puts them into elements marked with data-i18n.

const textsFolder = `${import.meta.env.BASE_URL}data/i18n/`;

// Looks up a key like "nav.films" in the texts object (texts.nav.films)
function getText(texts, key) {
  return key.split('.').reduce((level, part) => level?.[part], texts);
}

// Fetches the JSON file for one language. Returns null if it fails.
async function fetchTexts(lang) {
  try {
    const response = await fetch(`${textsFolder}${lang}.json`);
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }
    return await response.json();
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error(`Could not load texts for "${lang}":`, error);
    return null;
  }
}

// Looks up the key and passes the text on; logs missing keys.
function translate(texts, key, applyText) {
  const text = getText(texts, key);
  if (typeof text === 'string') {
    applyText(text);
  } else {
    // eslint-disable-next-line no-console
    console.error(`Missing text for key "${key}"`);
  }
}

// Returns true if the texts were applied, false if the JSON could not be loaded.
export async function loadTexts(lang = 'sv') {
  const texts = await fetchTexts(lang);
  // Keep the current texts if the JSON could not be loaded.
  if (!texts) {
    return false;
  }

  document.querySelectorAll('[data-i18n]').forEach((element) => {
    translate(texts, element.dataset.i18n, (text) => {
      element.textContent = text;
    });
  });

  document.querySelectorAll('[data-i18n-aria]').forEach((element) => {
    translate(texts, element.dataset.i18nAria, (text) => {
      element.setAttribute('aria-label', text);
    });
  });

  document.documentElement.lang = lang;
  return true;
}
