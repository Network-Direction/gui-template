/**
 * @fileoverview Objects used to manage the theme context.
 * This defines object types for theme management, and an empty context.
 * These objects are kept separate from the provider, so fast refresh (in Vite) continues to work.
 * @exports Theme
 * @exports ThemeContext
 */

import { createContext } from "react";

// Define the possible theme values.
export type Theme = "light" | "dark";

// The value shared through the theme context
interface ThemeContextValue {
  /** Variable containing the theme */
  theme: Theme;

  /** Variable containing a function to change the theme */
  toggleTheme: () => void;
}

/* Create the context
 * The default is null until ThemeProvider supplies a value
 */
export const ThemeContext = createContext<ThemeContextValue | null>(null);
