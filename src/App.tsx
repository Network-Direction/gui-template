import { BrowserRouter, Routes, Route } from 'react-router-dom'

import './App.css'

import Home from './components/pages/Home'
import About from './components/pages/About'
import Settings from './components/pages/Settings'
import Login from './components/pages/Login'
import { Sidebar } from './components/organisms/sidebar'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/settings" element={<Settings />} />
        <Route path="/login" element={<Login />} />
        <Route path="/test" element={<Sidebar />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
