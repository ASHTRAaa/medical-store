import LicenseCard from '../../component/license-card/LicenseCard'
import './LicenseDetailsLayout.css'

const LICENSE_RECORDS = [
  {
    id: 'primary-form-20',
    title: 'Primary Pharmacy License',
    licenseNumber: 'XXXXXX',
    validityBadge: 'Valid until XXXX',
    pharmacyName: 'Praveen Medical Store',
    holderName: 'XXXX',
    premisesAddress:
      'Post Office, Ashram, Nh 24, Maigal Ganj, Lakhimpur Kheri-261505, Uttar Pradesh.',
    licenseType: 'Drugs & Cosmetic License (Form 20)',
    issuingAuthority: 'XXXX',
    issueDate: 'XXXX',
    expiryDate: 'XXXX',
    lastUpdated: '12 Dec 2026',
  },
  {
    id: 'secondary-form-21',
    title: 'Pharmacy License',
    licenseNumber: 'XXXXXX',
    validityBadge: 'Valid until XXXX',
    pharmacyName: 'Praveen Medical Store',
    holderName: 'XXXX',
    premisesAddress:
      'Post Office, Ashram, Nh 24, Maigal Ganj, Lakhimpur Kheri-261505, Uttar Pradesh.',
    licenseType: 'Drugs & Cosmetic License (Form 21)',
    issuingAuthority: 'XXXX',
    issueDate: 'XXXX',
    expiryDate: 'XXXX',
    lastUpdated: '12 Dec 2026',
  },
]

function LicenseDetailsLayout({ onNavigate }) {
  return (
    <div className="license-details-layout">
      <section
        className="license-details-layout__hero"
        aria-labelledby="license-details-heading"
      >
        <div className="license-details-layout__hero-inner">
          <nav
            className="license-details-layout__breadcrumb"
            aria-label="Breadcrumb"
          >
            <button
              type="button"
              className="license-details-layout__crumb-link"
              onClick={() => onNavigate?.('home')}
            >
              Home
            </button>
            <span
              className="license-details-layout__crumb-sep"
              aria-hidden="true"
            >
              /
            </span>
            <span className="license-details-layout__crumb-current">
              License Details
            </span>
          </nav>

          <h1
            id="license-details-heading"
            className="license-details-layout__title"
          >
            Pharmacy License Details
          </h1>
          <p className="license-details-layout__subtitle">
            Official license information for the licensed premises, as
            maintained by the pharmacy.
          </p>
        </div>
      </section>

      <section
        className="license-details-layout__records"
        aria-label="Pharmacy license records"
      >
        <div className="license-details-layout__records-inner">
          <div className="license-details-layout__cards">
            {LICENSE_RECORDS.map((record) => (
              <LicenseCard
                key={record.id}
                title={record.title}
                licenseNumber={record.licenseNumber}
                validityBadge={record.validityBadge}
                pharmacyName={record.pharmacyName}
                holderName={record.holderName}
                premisesAddress={record.premisesAddress}
                licenseType={record.licenseType}
                issuingAuthority={record.issuingAuthority}
                issueDate={record.issueDate}
                expiryDate={record.expiryDate}
                lastUpdated={record.lastUpdated}
              />
            ))}
          </div>

          <div className="license-details-layout__verify-note">
            <span
              className="license-details-layout__verify-icon"
              aria-hidden="true"
            >
              <svg viewBox="0 0 20 20" fill="none">
                <circle
                  cx="10"
                  cy="10"
                  r="7.5"
                  stroke="currentColor"
                  strokeWidth="1.5"
                />
                <path
                  d="M10 9.2V13.4M10 6.8H10.01"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                />
              </svg>
            </span>
            <p className="license-details-layout__verify-text">
              To verify this license independently, you may contact the issuing
              authority named above or the pharmacy directly.
            </p>
          </div>
        </div>
      </section>
    </div>
  )
}

export default LicenseDetailsLayout
