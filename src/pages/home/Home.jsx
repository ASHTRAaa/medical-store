import HeroLayout from '../../layout/homeLayout/HeroLayout'
import PharmacyLicenseLayout from '../../layout/homeLayout/PharmacyLicenseLayout'
import RegisteredPharmacistsLayout from '../../layout/homeLayout/RegisteredPharmacistsLayout'
import ContactInfoLayout from '../../layout/homeLayout/ContactInfoLayout'
import './Home.css'

function Home({ onNavigate }) {
  return (
    <div className="home-page">
      <HeroLayout onNavigate={onNavigate} />
      <PharmacyLicenseLayout onNavigate={onNavigate} />
      <RegisteredPharmacistsLayout />
      <ContactInfoLayout />
    </div>
  )
}

export default Home
