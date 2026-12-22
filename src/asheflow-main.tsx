import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './styles/site.css'
import AsheFlow from './pages/AsheFlow'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <AsheFlow />
  </StrictMode>,
)
