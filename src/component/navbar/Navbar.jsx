import { useState } from 'react'
import StoreLogo from '../store-logo/StoreLogo'
import './Navbar.css'

const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'license-details', label: 'License Details' },
  { id: 'registered-pharmacists', label: 'Registered Pharmacists' },
  { id: 'medicines', label: 'Medicines' },
  { id: 'contact', label: 'Contact' },
]

function Navbar({ activePage, onNavigate }) {
  const [menuOpen, setMenuOpen] = useState(false)

  const handleSelect = (pageId) => {
    onNavigate(pageId)
    setMenuOpen(false)
  }

  return (
    <header className="navbar">
      <div className="navbar__container">
        <button
          type="button"
          className="navbar__brand"
          onClick={() => handleSelect('home')}
          aria-label="Praveen Medical Store Home"
        >
          <span className="navbar__logo" aria-hidden="true">
            <StoreLogo className="navbar__logo-svg" />
          </span>
          <span className="navbar__brand-name">Praveen Medical Store</span>
        </button>

        <button
          type="button"
          className="navbar__toggle"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          <span className={`navbar__toggle-bar ${menuOpen ? 'is-open' : ''}`} />
          <span className={`navbar__toggle-bar ${menuOpen ? 'is-open' : ''}`} />
          <span className={`navbar__toggle-bar ${menuOpen ? 'is-open' : ''}`} />
        </button>

        <nav
          className={`navbar__nav ${menuOpen ? 'navbar__nav--open' : ''}`}
          aria-label="Primary navigation"
        >
          <ul className="navbar__list">
            {NAV_ITEMS.map((item) => {
              const isActive = activePage === item.id

              return (
                <li key={item.id} className="navbar__item">
                  <button
                    type="button"
                    className={`navbar__link ${isActive ? 'navbar__link--active' : ''}`}
                    aria-current={isActive ? 'page' : undefined}
                    onClick={() => handleSelect(item.id)}
                  >
                    <span className="navbar__link-label">{item.label}</span>
                  </button>
                </li>
              )
            })}
          </ul>
        </nav>
      </div>
    </header>
  )
}

export default Navbar
