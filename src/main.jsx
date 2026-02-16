import { StrictMode } from 'react'
import React from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter } from 'react-router-dom'
import Stair from './Components/Common/stair.jsx'


createRoot(document.getElementById('root')).render(

  <React.StrictMode>
    <BrowserRouter>
    <Stair>
      <App/>
    </Stair>
    </BrowserRouter>
  </React.StrictMode>
 
)
