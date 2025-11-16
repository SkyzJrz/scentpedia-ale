import { StrictMode, useState } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'

import Navbar from './components/Navbar'
import HomePage from './pages/HomePage'
import PerfumesPage from './pages/PerfumesPage'
import NotesGuidePage from './pages/NotesGuidePage'
import ProfilePage from './pages/ProfilePage'
import PWABadge from './PWABadge'

function AppRoot() {
  const [currentPage, setCurrentPage] = useState('home')

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <HomePage />
      case 'perfumes':
        return <PerfumesPage />
      case 'notes':
        return <NotesGuidePage />
      case 'profile':
        return <ProfilePage />
      default:
        return <HomePage />
    }
  }

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      <Navbar currentPage={currentPage} onNavigate={setCurrentPage} />
      <div className="flex-1">{renderPage()}</div>
      <PWABadge />
    </div>
  )
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <AppRoot />
  </StrictMode>,
)
