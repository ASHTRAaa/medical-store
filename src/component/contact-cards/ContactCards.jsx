import './ContactCards.css'

const DEFAULT_ADDRESS =
  'Post Office, Ashram, Nh 24, Maigal Ganj, Lakhimpur Kheri-261505, Uttar Pradesh.'

function ContactCards({
  pharmacyName = 'Praveen Medical Store',
  address = DEFAULT_ADDRESS,
  businessHours = 'Mon–Sat: 8:00 AM – 10:00 PM',
}) {
  return (
    <div className="contact-cards">
      <article className="contact-cards__card">
        <div className="contact-cards__item">
          <span className="contact-cards__icon" aria-hidden="true">
            <svg viewBox="0 0 20 20" fill="none">
              <path
                d="M3.5 8.5L4.8 4.2C4.95 3.75 5.37 3.5 5.84 3.5H14.16C14.63 3.5 15.05 3.75 15.2 4.2L16.5 8.5M3.5 8.5V15.5C3.5 16.05 3.95 16.5 4.5 16.5H15.5C16.05 16.5 16.5 16.05 16.5 15.5V8.5M3.5 8.5H16.5M8 16.5V12H12V16.5"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </span>
          <div className="contact-cards__details">
            <span className="contact-cards__label">PHARMACY</span>
            <p className="contact-cards__value">{pharmacyName}</p>
          </div>
        </div>

        <div className="contact-cards__divider" />

        <div className="contact-cards__item">
          <span className="contact-cards__icon" aria-hidden="true">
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
          <div className="contact-cards__details">
            <span className="contact-cards__label">
              LICENSED PREMISES ADDRESS
            </span>
            <p className="contact-cards__value">{address}</p>
          </div>
        </div>
      </article>

      <article className="contact-cards__card">
        <div className="contact-cards__item">
          <span className="contact-cards__icon" aria-hidden="true">
            <svg viewBox="0 0 20 20" fill="none">
              <circle
                cx="10"
                cy="10"
                r="6.8"
                stroke="currentColor"
                strokeWidth="1.5"
              />
              <path
                d="M10 6.5V10.2L12.5 11.6"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </span>
          <div className="contact-cards__details">
            <span className="contact-cards__label">BUSINESS HOURS</span>
            <p className="contact-cards__value">{businessHours}</p>
          </div>
        </div>
      </article>
    </div>
  )
}

export default ContactCards
