import React from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import './index.css'


createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    {/* <AppProvider/> */}
    <App />
    {/* <AppProvider/> */}
    {/* <Sample/> */}
    {/* <Card/> */}
    {/* <Users/> */}
  </React.StrictMode>
)
