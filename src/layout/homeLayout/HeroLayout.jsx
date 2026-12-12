import StoreLogo from '../../component/store-logo/StoreLogo'
import './HeroLayout.css'

const CREDENTIAL_ITEMS = [
  {
    id: 'license',
    label: 'License No.',
    value: 'XXXXXX',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M12 2.75L14.3 4.35L17.1 4.15L18.1 6.75L20.5 8.15L20 10.9L21.25 13.4L19.4 15.55L19.3 18.35L16.65 19.15L15 21.4L12.3 20.65L9.7 21.85L7.65 19.9L4.85 19.75L4.15 17.05L1.95 15.3L2.8 12.6L1.7 9.95L3.65 7.95L3.9 5.15L6.6 4.45L8.4 2.3L11.1 3.15L12 2.75Z"
          fill="currentColor"
        />
        <path
          d="M9.2 12.2L11.1 14.1L15.1 10.1"
          stroke="#FFFFFF"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    id: 'validity',
    label: 'Validity',
    value: 'Valid until 30 Mar 2031',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <rect
          x="3.5"
          y="5"
          width="17"
          height="15.5"
          rx="2.5"
          stroke="currentColor"
          strokeWidth="1.8"
        />
        <path
          d="M3.5 9.5H20.5M8 3V6.5M16 3V6.5"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        <rect x="7.5" y="12.5" width="3" height="2.5" rx="0.6" fill="currentColor" />
      </svg>
    ),
  },
  {
    id: 'pharmacists',
    label: 'Registered pharmacists on duty',
    value: '1',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <circle cx="9.5" cy="8" r="3.25" fill="currentColor" />
        <path
          d="M3.5 18.5C3.5 15.4624 5.96243 13 9 13H10C13.0376 13 15.5 15.4624 15.5 18.5V19.5H3.5V18.5Z"
          fill="currentColor"
        />
        <path
          d="M16.2 11.8L17.6 13.2L20.5 10.3"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
]

function HeroLayout({ onNavigate }) {
  return (
    <section className="hero-layout" aria-labelledby="hero-heading">
      <div className="hero-layout__container">
        <div className="hero-layout__content">
          <h1 id="hero-heading" className="hero-layout__title">
            Praveen Medical Store License &amp; Registered Pharmacist Information
          </h1>

          <p className="hero-layout__description">
            Explore the official pharmacy license details, registered pharmacist
            credentials, and regulatory information for Praveen Medical Store to
            ensure transparency, trust, and compliance with applicable government
            guidelines.
          </p>

          <div className="hero-layout__actions">
            <button
              type="button"
              className="hero-layout__btn hero-layout__btn--primary"
              onClick={() => onNavigate?.('license-details')}
            >
              <svg
                className="hero-layout__btn-icon"
                viewBox="0 0 20 20"
                fill="none"
                aria-hidden="true"
              >
                <circle
                  cx="10"
                  cy="10"
                  r="7.5"
                  stroke="currentColor"
                  strokeWidth="1.6"
                />
                <path
                  d="M7 10.2L9 12.2L13.2 8"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <span>View License Details</span>
            </button>

            <button
              type="button"
              className="hero-layout__btn hero-layout__btn--secondary"
              onClick={() => onNavigate?.('registered-pharmacists')}
            >
              <svg
                className="hero-layout__btn-icon"
                viewBox="0 0 20 20"
                fill="none"
                aria-hidden="true"
              >
                <circle
                  cx="7.5"
                  cy="7"
                  r="2.5"
                  stroke="currentColor"
                  strokeWidth="1.5"
                />
                <path
                  d="M3 15.5C3 13.2 4.9 11.5 7.5 11.5C10.1 11.5 12 13.2 12 15.5"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
                <circle
                  cx="13.5"
                  cy="7.5"
                  r="2"
                  stroke="currentColor"
                  strokeWidth="1.5"
                />
                <path
                  d="M13 11.8C15.1 11.9 16.8 13.3 17 15.5"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
              </svg>
              <span>View Pharmacist Details</span>
            </button>
          </div>

          <p className="hero-layout__updated">
            <svg
              className="hero-layout__updated-icon"
              viewBox="0 0 20 20"
              fill="none"
              aria-hidden="true"
            >
              <circle
                cx="10"
                cy="10"
                r="7.5"
                stroke="currentColor"
                strokeWidth="1.5"
              />
              <path
                d="M10 6V10.2L12.6 11.8"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <span>Information last updated on 12 Dec 2026</span>
          </p>
        </div>

        <aside className="hero-layout__card" aria-label="Store license summary">
          <div className="hero-layout__card-accent" />
          <div className="hero-layout__card-body">
            <div className="hero-layout__card-header">
              <span className="hero-layout__card-logo">
                <StoreLogo className="hero-layout__card-logo-svg" />
              </span>
              <h2 className="hero-layout__card-title">Praveen Medical Store</h2>
            </div>

            <div className="hero-layout__info-list">
              {CREDENTIAL_ITEMS.map((item) => (
                <div key={item.id} className="hero-layout__info-item">
                  <span className="hero-layout__info-icon">{item.icon}</span>
                  <div className="hero-layout__info-text">
                    <span className="hero-layout__info-label">{item.label}</span>
                    <span className="hero-layout__info-value">{item.value}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </aside>
      </div>
    </section>
  )
}

export default HeroLayout
