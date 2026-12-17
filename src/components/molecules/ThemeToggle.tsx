/**
 * @fileoverview Molecule. The button to toggle between light and dark theme.
 * @exports ThemeToggle
 */

import "./ThemeToggle.css";

// Icons from Font Awesome 6 (react-icons/fa6)
import { FaMoon, FaSun } from "react-icons/fa6";

// Custom hooks
import { useTheme } from "../../hooks/useTheme";

interface ThemeToggleProps {
  /** A boolean value that states whether the sidebar is open */
  isOpen: boolean;
}

/**
 * Toggle button to change the theme
 *
 * @param isOpen - A boolean value that states whether the sidebar is open
 */
export function ThemeToggle({ isOpen }: ThemeToggleProps) {
  // Set the light/dark theme and toggle function from the custom hook
  const { theme, toggleTheme } = useTheme();

  return (
    <button
      className="nav-link theme-toggle"
      onClick={toggleTheme}
      aria-label={`Switch to ${theme === "light" ? "Dark Mode" : "Light Mode"}`}
    >
      <span className="nav-icon">
        {theme === "light" ? <FaSun /> : <FaMoon />}
      </span>
      {isOpen && (
        <span className="nav-text">
          {theme === "light" ? "Dark Mode" : "Light Mode"}
        </span>
      )}
    </button>
  );
}
