import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

// Custom styles
import './styles/themes.css'
import './styles/styles.css'

import App from './App.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
