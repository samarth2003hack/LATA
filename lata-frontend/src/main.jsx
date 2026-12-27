import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router'
import './index.css'
import App from './App.jsx'
import BagProvider from './bag/BagProvider.jsx'
import AuthProvider from './auth/AuthProvider.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <AuthProvider>
        <BagProvider>
          <App />
        </BagProvider>
      </AuthProvider>
    </BrowserRouter>
  </StrictMode>,
)