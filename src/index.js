// src/main.jsx
import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.js'
import './index.css' // This makes sure Tailwind works!

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)