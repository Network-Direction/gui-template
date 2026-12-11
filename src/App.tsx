import { BrowserRouter, Routes, Route, Outlet } from 'react-router-dom'

import './App.css'

import Home from './components/pages/Home'
import About from './components/pages/About'
import Settings from './components/pages/Settings'
import Login from './components/pages/Login'
import { Sidebar } from './components/organisms/Sidebar'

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

function App() {
  return (
    <BrowserRouter>
      <Routes>
        /* Routes with sidebar layout */
        <Route element={<MainLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/settings" element={<Settings />} />
        </Route>

        /* Full screen routes (no sidebar) */
        <Route path="/login" element={<Login />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
