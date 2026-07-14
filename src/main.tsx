import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.tsx'
import TestPage from './TestPage.tsx'
import './index.css'

const path = window.location.pathname.replace(/\/+$/, '') || '/'
const Page = path === '/test' ? TestPage : App

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Page />
  </StrictMode>,
)
