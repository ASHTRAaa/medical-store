import LicenseDetailsLayout from '../../layout/licenseDetailsLayout/LicenseDetailsLayout'
import './LicenseDetails.css'

function LicenseDetails({ onNavigate }) {
  return (
    <div className="license-details-page">
      <LicenseDetailsLayout onNavigate={onNavigate} />
    </div>
  )
}

export default LicenseDetails
