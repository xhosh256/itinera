import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App.jsx'
import {AuthProvider} from "./context/AuthContext.jsx";
import './variables.css';
import {StompProvider} from "./context/StompContext.jsx";

createRoot(document.getElementById('root')).render(
  <StrictMode>
      <BrowserRouter>
          <StompProvider>
              <AuthProvider>
                  <App />
              </AuthProvider>
          </StompProvider>
      </BrowserRouter>
  </StrictMode>,
)
