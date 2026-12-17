/**
 * @fileoverview The main entry point to the app
 * Context provider for theme (light/dark)
 * Context provider for toast popups
 * Context provider for modals
 */

import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

// Custom styles
import "./styles/reset.css";
import "./styles/themes.css";
import "./styles/styles.css";

// The main app
import App from "./App.tsx";

// The light/dark theme provider
import { ThemeProvider } from "./context/ThemeContext.tsx";

// The toast notification provider
import { ToastProvider } from "./context/ToastContext.tsx";

// The modal handler
import { ModalProvider } from "./context/ModalContext.tsx";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <ThemeProvider>
      <ToastProvider>
        <ModalProvider>
          <App />
        </ModalProvider>
      </ToastProvider>
    </ThemeProvider>
  </StrictMode>,
);
