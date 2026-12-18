/**
 * @fileoverview Theme context manager. Applies the theme to the entire app.
 * @exports ThemeProvider
 */

import { useState, useEffect, type ReactNode } from "react";
import { flushSync } from "react-dom";

// Import objects used in the context
import { ThemeContext, type Theme } from "./themeContextObject";

/**
 * Get the initial theme from the data-theme attribute on <html>.
 * public/theme-init.js sets it (from local storage or system preference) before React loads.
 *
 * @returns The initial theme ('light' or 'dark').
 */
function getInitialTheme(): Theme {
  const current = document.documentElement.dataset.theme;
  return current === "light" || current === "dark" ? current : "light";
}

/**
 * Provides the current theme and a toggle function to children
 *
 * @param children - The child nodes that the theme applies to
 */
export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<Theme>(getInitialTheme);

  // Runs outside the Sidebar, so the theme applies on every page, including login (which doesn't use the sidebar)
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  /**
   * Switches between light and dark themes.
   * Where the browser supports it, the change crossfades using the View Transitions API.
   * @see https://developer.mozilla.org/en-US/docs/Web/API/View_Transition_API
   */
  const toggleTheme = () => {
    const next: Theme = theme === "light" ? "dark" : "light";

    /* Only save when the user chooses a theme (not on first load).
       Until then nothing is saved, so theme-init.js keeps following the OS setting on each visit */
    try {
      localStorage.setItem("theme", next);
    } catch {
      console.warn("Could not save theme to local storage");
    }

    const applyTheme = () => {
      // Set the attribute here as well as in the effect, so the new theme is in place before the browser takes its 'after' snapshot
      document.documentElement.dataset.theme = next;
      // flushSync makes React update the page now, rather than later, so the toggle icon is also in the snapshot
      flushSync(() => setTheme(next));
    };

    // Browsers without view transitions switch instantly
    if (!("startViewTransition" in document)) {
      applyTheme();
      return;
    }

    document.startViewTransition(applyTheme);
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {/* Pass the context to child nodes */}
      {children}
    </ThemeContext.Provider>
  );
}
