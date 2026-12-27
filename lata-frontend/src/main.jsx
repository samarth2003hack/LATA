import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router'
import './index.css'
import App from './App.jsx'
import BagProvider from './bag/BagProvider.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
            <BagProvider>
        <App />
      </BagProvider>
    </BrowserRouter>
  </StrictMode>,
)