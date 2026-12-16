/**
 * @fileoverview Apply the theme before first paint
 * This needs to be JS not TS
 * Used in the <head> of index.html
 */

(function applyInitialTheme() {
  let saved = null;
  try {
    saved = localStorage.getItem('theme');
  } catch {
    console.error("Could not read from local storage")
  }

  const dark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    document.documentElement.dataset.theme = 
      saved === 'light' || saved === 'dark' ? saved : (dark ? 'dark' : 'light');
})();
