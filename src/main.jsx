import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import ContactApp from './ContactApp';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    {/* <App /> */}
    <ContactApp/>
  </StrictMode>,
)
