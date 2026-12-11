/**
 * @fileoverview Main application component
 * Defines a layo`ut with a sidebar and main content area.
 * Defines routes for the application using React Router.
 */

import { BrowserRouter, Routes, Route, Outlet } from 'react-router-dom'

// Pages
import { Home } from './components/pages/Home'
import { About } from './components/pages/About'
import { Settings } from './components/pages/Settings'
import { Login } from './components/pages/Login'

// Organisms
import { Sidebar } from './components/organisms/Sidebar'


/**
 * The template layout for the application, with a sidebar and main content area.
 */
function MainLayout() {
  return (
    <div className="layout">
      <Sidebar />
      <main className="main-content">
        <Outlet />
      </main>
    </div>
  );
}


/**
 * The main application component, defining the route layout.
 */
function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Routes with sidebar layout */}
        <Route element={<MainLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/settings" element={<Settings />} />
        </Route>

        {/* Full screen routes (no sidebar) */}
        <Route path="/login" element={<Login />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
