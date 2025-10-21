import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

import NavBar from './pages/NavBar'

import { BrowserRouter } from 'react-router-dom'
import RoutesApp from './pages/Routes'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <NavBar/>
      <RoutesApp/>
    </BrowserRouter>
  </StrictMode>,
)
