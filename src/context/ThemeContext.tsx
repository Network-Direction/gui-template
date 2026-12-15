/**
 * @fileoverview Theme context manager. Applies the theme to the entire app.
 */

import { useState, useEffect, type ReactNode } from 'react';

// Import objects used in the context
import { ThemeContext, type Theme } from './themeContextObject';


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
 * Provides the current theme and a toggle function to children
 * 
 * @param children - The child nodes that the theme applies to 
 */
export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<Theme>(getInitialTheme);

  // Runs outside the Sidebar, so the saved theme applies on every page, including login (which doesn't use the sidebar)
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem('theme', theme);
  }, [theme]);

  const toggleTheme = () => setTheme(t => (t === 'light' ? 'dark' : 'light'));

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {/* Pass the context to child nodes */}
      {children}
    </ThemeContext.Provider>
  );
}