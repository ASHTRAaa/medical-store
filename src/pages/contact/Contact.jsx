import ContactPageLayout from '../../layout/contactLayout/ContactPageLayout'
import './Contact.css'

function Contact({ onNavigate }) {
  return (
    <div className="contact-page">
      <ContactPageLayout onNavigate={onNavigate} />
    </div>
  )
}

export default Contact
