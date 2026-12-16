/**
 * @fileoverview Theme context manager. Applies the theme to the entire app.
 */

import { useState, useEffect, type ReactNode } from 'react';

// Import objects used in the context
import { ThemeContext, type Theme } from './themeContextObject';


/**
 * Get the initial theme from the data-theme attribute on <html>.
 * public/theme-init.js sets it (from local storage or system preference) before React loads.
 * 
 * @returns The initial theme ('light' or 'dark').
 */
function getInitialTheme(): Theme {
  const current = document.documentElement.dataset.theme;
  return current === 'light' || current === 'dark' ? current : 'light';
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
    try {
      localStorage.setItem('theme', theme);
    } catch {
      console.warn("Could not save theme to local storage")
    }
  }, [theme]);

  const toggleTheme = () => setTheme(t => (t === 'light' ? 'dark' : 'light'));

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {/* Pass the context to child nodes */}
      {children}
    </ThemeContext.Provider>
  );
}