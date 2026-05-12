import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
// 1. Import it as CountProvider (Capitalized)
import { CountProvider } from './components/CountContext.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    {/* 2. Use the capitalized component name here */}
    <CountProvider>
      <App />
    </CountProvider>
  </StrictMode>
)
