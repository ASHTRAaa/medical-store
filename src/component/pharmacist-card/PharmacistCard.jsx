import './PharmacistCard.css'

function PharmacistCard({
  name = 'XXXX',
  qualification = 'D.Pharma',
  status = 'Currently Appointed',
  registrationNo = 'XXXXXX',
  registrationAuthority = 'Uttar Pradesh Pharmacy Council',
  updatedAt = '12 Dec 2026',
  photoUrl = '',
}) {
  return (
    <article className="pharmacist-card">
      <div className="pharmacist-card__banner">
        <div className="pharmacist-card__avatar-wrap">
          {photoUrl ? (
            <img
              src={photoUrl}
              alt={name}
              className="pharmacist-card__avatar-img"
            />
          ) : (
            <div
              className="pharmacist-card__avatar-placeholder"
              aria-label="Pharmacist portrait placeholder"
            >
              <svg viewBox="0 0 48 48" fill="none" aria-hidden="true">
                <circle cx="24" cy="18" r="8" fill="#0F764F" fillOpacity="0.22" />
                <circle
                  cx="24"
                  cy="18"
                  r="7.25"
                  stroke="#0F764F"
                  strokeWidth="1.6"
                />
                <path
                  d="M11 40C11.8 33.4 17.2 29.5 24 29.5C30.8 29.5 36.2 33.4 37 40"
                  fill="#0F764F"
                  fillOpacity="0.16"
                />
                <path
                  d="M11 40C11.8 33.4 17.2 29.5 24 29.5C30.8 29.5 36.2 33.4 37 40"
                  stroke="#0F764F"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                />
              </svg>
            </div>
          )}
        </div>
      </div>

      <div className="pharmacist-card__body">
        <div className="pharmacist-card__identity">
          <h3 className="pharmacist-card__name">{name}</h3>
          <p className="pharmacist-card__qualification">{qualification}</p>
          <span className="pharmacist-card__status">
            <svg
              className="pharmacist-card__status-icon"
              viewBox="0 0 16 16"
              fill="none"
              aria-hidden="true"
            >
              <circle cx="8" cy="8" r="7" fill="currentColor" />
              <path
                d="M5.2 8.1L7.1 10L10.9 6.2"
                stroke="#FFFFFF"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <span>{status}</span>
          </span>
        </div>

        <dl className="pharmacist-card__details">
          <div className="pharmacist-card__detail-row">
            <dt className="pharmacist-card__detail-label">Registration No.</dt>
            <dd className="pharmacist-card__detail-value">{registrationNo}</dd>
          </div>
          <div className="pharmacist-card__detail-row">
            <dt className="pharmacist-card__detail-label">
              Registration Authority
            </dt>
            <dd className="pharmacist-card__detail-value">
              {registrationAuthority}
            </dd>
          </div>
          <div className="pharmacist-card__detail-row">
            <dt className="pharmacist-card__detail-label">
              Information Updated
            </dt>
            <dd className="pharmacist-card__detail-value">{updatedAt}</dd>
          </div>
        </dl>
      </div>
    </article>
  )
}

export default PharmacistCard
