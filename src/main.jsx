//Il sert à détecter les erreurs dans ton code
import { StrictMode } from 'react'

//createRoot est la fonction qui donne à React le contrôle d’une partie de ta page HTML.
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

//React prend contrôle de cette zone et affiche mon application ici
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
