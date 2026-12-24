import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { App } from './app/App'
import { ProgressProvider } from './progress/Provider'
import '@fontsource-variable/geist'
import '@fontsource-variable/geist-mono'
import './styles/index.css'

const root = document.getElementById('root')
if (!root) throw new Error('Application root is missing.')
createRoot(root).render(<BrowserRouter><ProgressProvider><App /></ProgressProvider></BrowserRouter>)
