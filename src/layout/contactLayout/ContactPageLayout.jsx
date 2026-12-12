import ContactCards from '../../component/contact-cards/ContactCards'
import './ContactPageLayout.css'

function ContactPageLayout({ onNavigate }) {
  return (
    <div className="contact-page-layout">
      <section
        className="contact-page-layout__hero"
        aria-labelledby="contact-page-heading"
      >
        <div className="contact-page-layout__hero-inner">
          <nav
            className="contact-page-layout__breadcrumb"
            aria-label="Breadcrumb"
          >
            <button
              type="button"
              className="contact-page-layout__crumb-link"
              onClick={() => onNavigate?.('home')}
            >
              Home
            </button>
            <span
              className="contact-page-layout__crumb-sep"
              aria-hidden="true"
            >
              /
            </span>
            <span className="contact-page-layout__crumb-current">Contact</span>
          </nav>

          <h1
            id="contact-page-heading"
            className="contact-page-layout__title"
          >
            Contact Information
          </h1>
          <p className="contact-page-layout__subtitle">
            Reach the pharmacy for enquiries or to verify any information shown
            on this website.
          </p>
        </div>
      </section>

      <section
        className="contact-page-layout__content"
        aria-label="Pharmacy contact details"
      >
        <div className="contact-page-layout__content-inner">
          <ContactCards />
        </div>
      </section>
    </div>
  )
}

export default ContactPageLayout
