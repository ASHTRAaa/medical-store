import MedicinesLayout from '../../layout/medicinesLayout/MedicinesLayout'
import './Medicines.css'

function Medicines({ onNavigate }) {
  return (
    <div className="medicines-page">
      <MedicinesLayout onNavigate={onNavigate} />
    </div>
  )
}

export default Medicines
