import React from 'react'
import { renderToString } from 'react-dom/server'
import App from './App.jsx'

/** Renders the page to HTML at build time (see scripts/prerender.mjs). */
export function render() {
  return renderToString(
    <React.StrictMode>
      <App />
    </React.StrictMode>,
  )
}
