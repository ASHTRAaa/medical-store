import PharmacistCard from '../../component/pharmacist-card/PharmacistCard'
import './RegisteredPharmacistsLayout.css'

const PHARMACISTS = [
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

function RegisteredPharmacistsLayout() {
  return (
    <section
      className="pharmacists-layout"
      aria-labelledby="registered-pharmacists-heading"
    >
      <div className="pharmacists-layout__container">
        <header className="pharmacists-layout__header">
          <h2
            id="registered-pharmacists-heading"
            className="pharmacists-layout__title"
          >
            Registered Pharmacists Appointed at Our Pharmacy
          </h2>
          <p className="pharmacists-layout__subtitle">
            Pharmacists currently appointed at the licensed premises.
          </p>
        </header>

        <div className="pharmacists-layout__grid">
          {PHARMACISTS.map((pharmacist) => (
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
      </div>
    </section>
  )
}

export default RegisteredPharmacistsLayout
