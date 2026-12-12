import LicenseCard from '../../component/license-card/LicenseCard'
import './PharmacyLicenseLayout.css'

function PharmacyLicenseLayout({ onNavigate }) {
  return (
    <section
      className="pharmacy-license-layout"
      aria-labelledby="pharmacy-license-heading"
    >
      <div className="pharmacy-license-layout__container">
        <header className="pharmacy-license-layout__header">
          <h2
            id="pharmacy-license-heading"
            className="pharmacy-license-layout__title"
          >
            Pharmacy License Details
          </h2>
          <p className="pharmacy-license-layout__subtitle">
            Official license information for our licensed premises.
          </p>
        </header>

        <LicenseCard
          title="Primary Pharmacy License"
          licenseNumber="XXXXXX"
          validityBadge="Valid until XXXX"
          licenseType="Drugs & Cosmetic License (Form 20)"
        />

        <div className="pharmacy-license-layout__footer">
          <button
            type="button"
            className="pharmacy-license-layout__more-link"
            onClick={() => onNavigate?.('license-details')}
          >
            <span>View all 2 license records</span>
            <span
              className="pharmacy-license-layout__more-arrow"
              aria-hidden="true"
            >
              &rarr;
            </span>
          </button>
        </div>
      </div>
    </section>
  )
}

export default PharmacyLicenseLayout
