import { useState } from 'react'
import MainLayout from './layout/MainLayout'
import Home from './pages/home/Home'
import LicenseDetails from './pages/license-details/LicenseDetails'
import RegisteredPharmacists from './pages/registered-pharmacists/RegisteredPharmacists'
import Medicines from './pages/medicines/Medicines'
import Contact from './pages/contact/Contact'
import './App.css'

const PAGE_COMPONENTS = {
  home: Home,
  'license-details': LicenseDetails,
  'registered-pharmacists': RegisteredPharmacists,
  medicines: Medicines,
  contact: Contact,
}

function App() {
  const [activePage, setActivePage] = useState('home')
  const ActivePageComponent = PAGE_COMPONENTS[activePage] || Home

  const handleNavigate = (pageId) => {
    setActivePage(pageId)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <MainLayout activePage={activePage} onNavigate={handleNavigate}>
      <ActivePageComponent onNavigate={handleNavigate} />
    </MainLayout>
  )
}

export default App
