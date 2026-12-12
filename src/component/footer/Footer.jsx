import StoreLogo from '../store-logo/StoreLogo'
import './Footer.css'

const QUICK_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'license-details', label: 'License Details' },
  { id: 'registered-pharmacists', label: 'Registered Pharmacists' },
  { id: 'medicines', label: 'Medicines' },
  { id: 'contact', label: 'Contact' },
]

function Footer({ onNavigate }) {
  return (
    <footer className="footer">
      <div className="footer__container">
        <div className="footer__grid">
          <div className="footer__brand-col">
            <button
              type="button"
              className="footer__brand"
              onClick={() => onNavigate?.('home')}
            >
              <span className="footer__logo" aria-hidden="true">
                <StoreLogo className="footer__logo-svg" />
              </span>
              <span className="footer__brand-name">Praveen Medical Store</span>
            </button>

            <p className="footer__description">
              Praveen Medical Store, located at NH 24, Maigal Ganj, Lakhimpur
              Kheri, is a healthcare pharmacy providing prescribed medicines and
              essential healthcare products to patients. The store operates with
              duly licensed pharmacy facilities and registered pharmacist
              supervision, ensuring safe, reliable, and accessible medication
              services in accordance with applicable government regulations.
            </p>
          </div>

          <div className="footer__col">
            <h3 className="footer__heading">QUICK LINKS</h3>
            <ul className="footer__link-list">
              {QUICK_LINKS.map((item) => (
                <li key={item.id}>
                  <button
                    type="button"
                    className="footer__link"
                    onClick={() => onNavigate?.(item.id)}
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer__col">
            <h3 className="footer__heading">LICENSE INFORMATION</h3>
            <div className="footer__license-block">
              <span className="footer__license-label">License No.</span>
              <p className="footer__license-value">XXXXXX</p>
            </div>
            <ul className="footer__link-list">
              <li>
                <button
                  type="button"
                  className="footer__link footer__link--arrow"
                  onClick={() => onNavigate?.('license-details')}
                >
                  <span>View license details</span>
                  <span className="footer__arrow" aria-hidden="true">
                    &rarr;
                  </span>
                </button>
              </li>
              <li>
                <button
                  type="button"
                  className="footer__link footer__link--arrow"
                  onClick={() => onNavigate?.('registered-pharmacists')}
                >
                  <span>Pharmacist information</span>
                  <span className="footer__arrow" aria-hidden="true">
                    &rarr;
                  </span>
                </button>
              </li>
            </ul>
          </div>

          <div className="footer__col">
            <h3 className="footer__heading">CONTACT</h3>
            <div className="footer__address">
              <span className="footer__address-icon" aria-hidden="true">
                <svg viewBox="0 0 20 20" fill="none">
                  <path
                    d="M10 17C10 17 15.2 12.6 15.2 8.5C15.2 5.63 12.87 3.3 10 3.3C7.13 3.3 4.8 5.63 4.8 8.5C4.8 12.6 10 17 10 17Z"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinejoin="round"
                  />
                  <circle
                    cx="10"
                    cy="8.5"
                    r="1.8"
                    stroke="currentColor"
                    strokeWidth="1.5"
                  />
                </svg>
              </span>
              <p className="footer__address-text">
                Post Office, Ashram, Nh 24, Maigal Ganj, Lakhimpur Kheri-261505,
                Uttar Pradesh.
              </p>
            </div>
          </div>
        </div>

        <div className="footer__disclaimer">
          <span className="footer__disclaimer-icon" aria-hidden="true">
            <svg viewBox="0 0 20 20" fill="none">
              <circle
                cx="10"
                cy="10"
                r="7.2"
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
          <p className="footer__disclaimer-text">
            Information displayed on this website is maintained by the pharmacy.
            Visitors may contact the pharmacy or relevant licensing authority
            for further verification.
          </p>
        </div>

        <div className="footer__bottom">
          <div className="footer__copyright">
            <p>&copy; 2026 Praveen Medical Store. All rights reserved.</p>
            <p className="footer__credit">
              Designed &amp; Developed by{' '}
              <a
                href="https://www.achaialabs.tech/"
                target="_blank"
                rel="noopener noreferrer"
                className="footer__credit-link"
              >
                Achaia Labs
              </a>
            </p>
          </div>

          <p className="footer__updated">
            Information last updated: 12 Dec 2026
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
