import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

try {
  if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
} catch (e) {}

createRoot(document.getElementById('root')).render(
  <App />,
)
