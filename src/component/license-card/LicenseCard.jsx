import './LicenseCard.css'

const ROW_ICONS = {
  pharmacyName: (
    <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path
        d="M3.5 8.5L4.8 4.2C4.95 3.75 5.37 3.5 5.84 3.5H14.16C14.63 3.5 15.05 3.75 15.2 4.2L16.5 8.5M3.5 8.5V15.5C3.5 16.05 3.95 16.5 4.5 16.5H15.5C16.05 16.5 16.5 16.05 16.5 15.5V8.5M3.5 8.5H16.5M8 16.5V12H12V16.5"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  ),
  licenseNumber: (
    <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <circle cx="10" cy="10" r="7" stroke="currentColor" strokeWidth="1.4" />
      <path
        d="M7.3 10.1L9.1 11.9L12.8 8.2"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  ),
  holderName: (
    <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <rect
        x="3.5"
        y="4.5"
        width="13"
        height="11"
        rx="2"
        stroke="currentColor"
        strokeWidth="1.4"
      />
      <circle cx="8" cy="9" r="1.75" stroke="currentColor" strokeWidth="1.3" />
      <path
        d="M5.75 13C6.1 11.8 7 11.3 8 11.3C9 11.3 9.9 11.8 10.25 13M12 8.5H14.5M12 11.5H14.5"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinecap="round"
      />
    </svg>
  ),
  premisesAddress: (
    <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path
        d="M10 17C10 17 15.2 12.6 15.2 8.5C15.2 5.63 12.87 3.3 10 3.3C7.13 3.3 4.8 5.63 4.8 8.5C4.8 12.6 10 17 10 17Z"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      <circle cx="10" cy="8.5" r="1.8" stroke="currentColor" strokeWidth="1.4" />
    </svg>
  ),
  licenseType: (
    <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <rect
        x="3.2"
        y="4.5"
        width="13.6"
        height="11"
        rx="2"
        stroke="currentColor"
        strokeWidth="1.4"
      />
      <path
        d="M6.2 8.5H10.5M6.2 11.5H13.8"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
    </svg>
  ),
  issuingAuthority: (
    <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path
        d="M3.5 7.5L10 3.5L16.5 7.5M4.5 16.5H15.5M6 9.5V14.5M10 9.5V14.5M14 9.5V14.5"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  ),
  issueDate: (
    <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <rect
        x="3.5"
        y="4.8"
        width="13"
        height="11.7"
        rx="2"
        stroke="currentColor"
        strokeWidth="1.4"
      />
      <path
        d="M3.5 8.5H16.5M7 3.3V5.8M13 3.3V5.8M8 12.2L9.5 13.7L12.3 10.9"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  ),
  expiryDate: (
    <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path
        d="M6 3.5H14M6 16.5H14M7 3.5V6.2C7 7.6 8.3 8.8 10 10C11.7 8.8 13 7.6 13 6.2V3.5M7 16.5V13.8C7 12.4 8.3 11.2 10 10C11.7 11.2 13 12.4 13 13.8V16.5"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  ),
  lastUpdated: (
    <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <circle cx="10" cy="10" r="6.8" stroke="currentColor" strokeWidth="1.4" />
      <path
        d="M10 6.5V10.2L12.5 11.6"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  ),
}

function LicenseCard({
  title = 'Primary Pharmacy License',
  licenseNumber = 'XXXXXX',
  validityBadge = 'Valid until XXXX',
  pharmacyName = 'Praveen Medical Store',
  holderName = 'XXXX',
  premisesAddress = 'Post Office, Ashram, Nh 24, Maigal Ganj, Lakhimpur Kheri-261505, Uttar Pradesh.',
  licenseType = 'Drugs & Cosmetic License (Form 20)',
  issuingAuthority = 'XXXX',
  issueDate = 'XXXX',
  expiryDate = 'XXXX',
  lastUpdated = '12 Dec 2026',
}) {
  const rows = [
    {
      id: 'pharmacy-name',
      label: 'Name of the Pharmacy',
      value: pharmacyName,
      icon: ROW_ICONS.pharmacyName,
    },
    {
      id: 'license-number',
      label: 'Pharmacy License Number',
      value: licenseNumber,
      icon: ROW_ICONS.licenseNumber,
    },
    {
      id: 'holder-name',
      label: 'License Holder Name',
      value: holderName,
      icon: ROW_ICONS.holderName,
    },
    {
      id: 'premises-address',
      label: 'Address of Licensed Premises',
      value: premisesAddress,
      icon: ROW_ICONS.premisesAddress,
    },
    {
      id: 'license-type',
      label: 'License Type',
      value: licenseType,
      icon: ROW_ICONS.licenseType,
    },
    {
      id: 'issuing-authority',
      label: 'Issuing Authority',
      value: issuingAuthority,
      icon: ROW_ICONS.issuingAuthority,
    },
    {
      id: 'issue-date',
      label: 'Issue Date',
      value: issueDate,
      icon: ROW_ICONS.issueDate,
    },
    {
      id: 'expiry-date',
      label: 'License Expiry / Validity',
      value: expiryDate,
      icon: ROW_ICONS.expiryDate,
    },
    {
      id: 'last-updated',
      label: 'Last Updated',
      value: lastUpdated,
      icon: ROW_ICONS.lastUpdated,
    },
  ]

  return (
    <article className="license-card">
      <div className="license-card__header">
        <div className="license-card__title-group">
          <span className="license-card__icon" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none">
              <path
                d="M12 3.5L18.5 6.2V11.8C18.5 15.8 15.7 19.3 12 20.5C8.3 19.3 5.5 15.8 5.5 11.8V6.2L12 3.5Z"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinejoin="round"
              />
              <path
                d="M9.5 12L11.2 13.7L14.8 10.1"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </span>
          <div>
            <h3 className="license-card__heading">{title}</h3>
            <p className="license-card__subtext">
              License No. {licenseNumber}
            </p>
          </div>
        </div>

        <span className="license-card__badge">{validityBadge}</span>
      </div>

      <dl className="license-card__list">
        {rows.map((row) => (
          <div key={row.id} className="license-card__row">
            <dt className="license-card__label">
              <span className="license-card__row-icon">{row.icon}</span>
              <span>{row.label}</span>
            </dt>
            <dd className="license-card__value">{row.value}</dd>
          </div>
        ))}
      </dl>
    </article>
  )
}

export default LicenseCard
