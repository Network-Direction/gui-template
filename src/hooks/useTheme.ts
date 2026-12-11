/**
 * @fileoverview A custom React hook to manage the application's theme (light or dark).
 */

import { useEffect, useState } from 'react';

// Define the possible theme values.
type Theme = 'light' | 'dark';


/**
 * Get the initial theme based on local storage or system preference.
 * 
 * @returns The initial theme ('light' or 'dark').
 */
function getInitialTheme(): Theme {
  // Get saved theme from local storage, if available.
  const saved = localStorage.getItem('theme');
  if (saved === 'light' || saved === 'dark') return saved;

  // If no saved theme, use system preference.
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}


/**
 * A custom React hook to manage the application's theme (light or dark).
 * 
 * @returns An object containing the current theme and a function to toggle it.
 */
export function useTheme() {
  // Get the theme
  const [theme, setTheme] = useState<Theme>(getInitialTheme);

  // Set the theme, and save changes to local storage
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem('theme', theme);
  }, [theme]);

  // Create the hook function to toggle the theme between light and dark
  const toggleTheme = () => setTheme((t) => (t === 'light' ? 'dark' : 'light'));
  
  return { theme, toggleTheme };
}
