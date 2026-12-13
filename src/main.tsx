import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

// Custom styles
import './styles/buttons.css'
import './styles/themes.css'
import './styles/styles.css'

// The main app
import App from './App.tsx'

// The light/dark theme provider
import { ThemeProvider } from './context/ThemeContext.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ThemeProvider>
      <App />
    </ThemeProvider>
  </StrictMode>,
)
