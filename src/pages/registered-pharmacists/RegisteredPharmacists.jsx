import RegisteredPharmacistsPageLayout from '../../layout/registeredPharmacistsLayout/RegisteredPharmacistsPageLayout'
import './RegisteredPharmacists.css'

function RegisteredPharmacists({ onNavigate }) {
  return (
    <div className="registered-pharmacists-page">
      <RegisteredPharmacistsPageLayout onNavigate={onNavigate} />
    </div>
  )
}

export default RegisteredPharmacists
