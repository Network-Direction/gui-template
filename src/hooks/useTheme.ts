/**
 * @fileoverview A custom React hook to manage the application's theme (light or dark).
 * @exports useTheme
 */

import { useContext } from "react";

// Import context
import { ThemeContext } from "../context/themeContextObject";

/**
 * A custom React hook to manage the application's theme (light or dark).
 * This is a wrapper for ThemeContext
 *
 * @returns the current theme, and the toggleTheme function
 */
export function useTheme() {
  const ctx = useContext(ThemeContext);

  // Throw an error if this function is used outside a ThemeProvider
  if (!ctx) throw new Error("useTheme must be used inside a ThemeProvider");

  return ctx;
}
