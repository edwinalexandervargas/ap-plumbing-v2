import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import { config } from '@fortawesome/fontawesome-svg-core'
import '@fortawesome/fontawesome-svg-core/styles.css'
import './index.css'
import App from './App.jsx'

// Ship FontAwesome's icon CSS in the stylesheet instead of injecting it with JavaScript,
// so the prerendered icons are sized correctly before React loads.
config.autoAddCss = false

const container = document.getElementById('root')
const app = (
  <StrictMode>
    <App />
  </StrictMode>
)

// The production build ships the page already rendered (scripts/prerender.js), so React
// attaches to that HTML. In `npm run dev` the root is empty and React renders it as before.
if (container.hasChildNodes()) hydrateRoot(container, app)
else createRoot(container).render(app)
