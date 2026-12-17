/**
 * @fileoverview Main application component
 * Defines the routes for the application using React Router.
 * Pages inside MainLayout get the sidebar, pages outside it are full screen.
 * @exports App
 */

import { BrowserRouter, Routes, Route } from "react-router-dom";

// Pages
import { Home } from "./components/pages/Home";
import { About } from "./components/pages/About";
import { Settings } from "./components/pages/Settings";
import { Login } from "./components/pages/Login";
import { NotFound } from "./components/pages/NotFound";
import { Forbidden } from "./components/pages/Forbidden";
import { ComponentTest } from "./components/pages/ComponentTest";

// Templates
import { MainLayout } from "./components/templates/MainLayout";

/**
 * The main application component, defining the route layout.
 */
export function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Routes with sidebar layout */}
        <Route element={<MainLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/settings" element={<Settings />} />
          <Route path="/components" element={<ComponentTest />} />

          {/* Forbidden (403) */}
          <Route path="/forbidden" element={<Forbidden />} />

          {/* Catch all route (404) */}
          <Route path="*" element={<NotFound />} />
        </Route>

        {/* Full screen routes (no sidebar) */}
        <Route path="/login" element={<Login />} />
      </Routes>
    </BrowserRouter>
  );
}
