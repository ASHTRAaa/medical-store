import PharmacistCard from '../../component/pharmacist-card/PharmacistCard'
import './RegisteredPharmacistsPageLayout.css'

const ACTIVE_PHARMACISTS = [
  {
    id: 'pharmacist-1',
    name: 'XXXX',
    qualification: 'D.Pharma',
    status: 'Currently Appointed',
    registrationNo: 'XXXXXX',
    registrationAuthority: 'Uttar Pradesh Pharmacy Council',
    updatedAt: '12 Dec 2026',
  },
]

function RegisteredPharmacistsPageLayout({ onNavigate }) {
  return (
    <div className="pharmacists-page-layout">
      <section
        className="pharmacists-page-layout__hero"
        aria-labelledby="pharmacists-page-heading"
      >
        <div className="pharmacists-page-layout__hero-inner">
          <nav
            className="pharmacists-page-layout__breadcrumb"
            aria-label="Breadcrumb"
          >
            <button
              type="button"
              className="pharmacists-page-layout__crumb-link"
              onClick={() => onNavigate?.('home')}
            >
              Home
            </button>
            <span
              className="pharmacists-page-layout__crumb-sep"
              aria-hidden="true"
            >
              /
            </span>
            <span className="pharmacists-page-layout__crumb-current">
              Registered Pharmacists
            </span>
          </nav>

          <h1
            id="pharmacists-page-heading"
            className="pharmacists-page-layout__title"
          >
            Registered Pharmacists Appointed at Our Pharmacy
          </h1>
          <p className="pharmacists-page-layout__subtitle">
            Only pharmacists whose appointment is currently active are listed on
            this page.
          </p>
        </div>
      </section>

      <section
        className="pharmacists-page-layout__content"
        aria-label="Active registered pharmacists"
      >
        <div className="pharmacists-page-layout__content-inner">
          <div className="pharmacists-page-layout__grid">
            {ACTIVE_PHARMACISTS.map((pharmacist) => (
              <PharmacistCard
                key={pharmacist.id}
                name={pharmacist.name}
                qualification={pharmacist.qualification}
                status={pharmacist.status}
                registrationNo={pharmacist.registrationNo}
                registrationAuthority={pharmacist.registrationAuthority}
                updatedAt={pharmacist.updatedAt}
              />
            ))}
          </div>

          <div className="pharmacists-page-layout__verify-note">
            <span
              className="pharmacists-page-layout__verify-icon"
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
            <p className="pharmacists-page-layout__verify-text">
              Registration details can be verified with the State Pharmacy
              Council or registration authority shown on each profile.
            </p>
          </div>
        </div>
      </section>
    </div>
  )
}

export default RegisteredPharmacistsPageLayout
