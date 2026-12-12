import ContactCards from '../../component/contact-cards/ContactCards'
import './ContactInfoLayout.css'

function ContactInfoLayout() {
  return (
    <section
      className="contact-info-layout"
      aria-labelledby="contact-info-heading"
    >
      <div className="contact-info-layout__container">
        <header className="contact-info-layout__header">
          <h2
            id="contact-info-heading"
            className="contact-info-layout__title"
          >
            Contact Information
          </h2>
          <p className="contact-info-layout__subtitle">
            Visit or contact the pharmacy for any enquiry or verification.
          </p>
        </header>

        <ContactCards />
      </div>
    </section>
  )
}

export default ContactInfoLayout
