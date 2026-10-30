import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { ErrorBoundary } from './components/ErrorBoundary'
import { initAmplitude } from './lib/amplitude'
import { initClarity } from './lib/clarity'
import { applyBrand } from './theme/brand'

applyBrand()
initAmplitude(import.meta.env.VITE_AMPLITUDE_API_KEY)
initClarity(import.meta.env.VITE_CLARITY_PROJECT_ID)

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ErrorBoundary>
      <App />
    </ErrorBoundary>
  </StrictMode>,
)
