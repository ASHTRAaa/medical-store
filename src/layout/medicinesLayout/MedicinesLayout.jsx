import { useMemo, useState } from 'react'
import './MedicinesLayout.css'

const DUMMY_MEDICINES = [
  { id: 1, name: '1ST CARE EXAMINATION GLOVES', availability: 'In stock', quantity: 296, mrp: 11.5, purchaseRate: 2.45 },
  { id: 2, name: '3CEF 1.5 GM INJ', availability: 'Limited stock', quantity: 5, mrp: 371.25, purchaseRate: 94.29 },
  { id: 3, name: 'AB-FLO-CAP', availability: 'In stock', quantity: 15, mrp: 20.51, purchaseRate: 15.63 },
  { id: 4, name: 'ABGEL EXPORT', availability: 'Limited stock', quantity: 1, mrp: 274.0, purchaseRate: 157.14 },
  { id: 5, name: 'ACECLO SR TAB', availability: 'In stock', quantity: 171, mrp: 10.1, purchaseRate: 7.69 },
  { id: 6, name: 'ACILOC 150MG TAB', availability: 'In stock', quantity: 870, mrp: 50.44, purchaseRate: 38.44 },
  { id: 7, name: 'ACILOC INJ', availability: 'In stock', quantity: 123, mrp: 6.75, purchaseRate: 5.14 },
  { id: 8, name: 'ACUCLAV 1.2GM VIAL', availability: 'In stock', quantity: 27, mrp: 150.24, purchaseRate: 114.47 },
  { id: 9, name: 'AUGMENTIN 625 DUO TAB', availability: 'In stock', quantity: 84, mrp: 223.0, purchaseRate: 171.2 },
  { id: 10, name: 'AZITHRAL 500MG TAB', availability: 'In stock', quantity: 60, mrp: 131.6, purchaseRate: 98.4 },
  { id: 11, name: 'CALPOL 650MG TAB', availability: 'In stock', quantity: 340, mrp: 32.5, purchaseRate: 24.1 },
  { id: 12, name: 'CHERICOF SYRUP 100ML', availability: 'Limited stock', quantity: 4, mrp: 118.0, purchaseRate: 86.5 },
  { id: 13, name: 'DOLO 650MG TAB', availability: 'In stock', quantity: 510, mrp: 33.76, purchaseRate: 25.12 },
  { id: 14, name: 'ECOSPRIN 75MG TAB', availability: 'In stock', quantity: 420, mrp: 5.4, purchaseRate: 3.9 },
  { id: 15, name: 'GLYCOMET-GP 1 TAB', availability: 'Out of stock', quantity: 0, mrp: 148.0, purchaseRate: 112.0 },
  { id: 16, name: 'LANTUS SOLOSTAR PEN', availability: 'Limited stock', quantity: 2, mrp: 635.0, purchaseRate: 495.0 },
  { id: 17, name: 'MONTAIR LC TAB', availability: 'In stock', quantity: 135, mrp: 215.0, purchaseRate: 162.5 },
  { id: 18, name: 'ORS ELECTROLYTE SACHET', availability: 'In stock', quantity: 190, mrp: 21.0, purchaseRate: 14.2 },
  { id: 19, name: 'PAN-D CAPSULE', availability: 'In stock', quantity: 260, mrp: 199.0, purchaseRate: 146.3 },
  { id: 20, name: 'PANTOP 40MG TAB', availability: 'In stock', quantity: 310, mrp: 165.0, purchaseRate: 118.4 },
  { id: 21, name: 'ROSUVAS 10MG TAB', availability: 'Out of stock', quantity: 0, mrp: 185.5, purchaseRate: 138.0 },
  { id: 22, name: 'SHELCAL 500MG TAB', availability: 'In stock', quantity: 145, mrp: 144.3, purchaseRate: 108.9 },
  { id: 23, name: 'TELMA 40MG TAB', availability: 'In stock', quantity: 210, mrp: 225.0, purchaseRate: 170.5 },
  { id: 24, name: 'ZIFI 200MG TAB', availability: 'Limited stock', quantity: 6, mrp: 109.5, purchaseRate: 82.15 },
]

const AVAILABILITY_OPTIONS = ['All', 'In stock', 'Limited stock', 'Out of stock']

const SORT_OPTIONS = [
  { value: 'name-asc', label: 'A-Z' },
  { value: 'qty-desc', label: 'Quantity (High first)' },
  { value: 'qty-asc', label: 'Quantity (Low first)' },
  { value: 'mrp-asc', label: 'MRP (Low first)' },
  { value: 'mrp-desc', label: 'MRP (High first)' },
]

const PAGE_SIZE = 8

const STATUS_CLASS_MAP = {
  'In stock': 'medicines-layout__badge--in-stock',
  'Limited stock': 'medicines-layout__badge--limited-stock',
  'Out of stock': 'medicines-layout__badge--out-of-stock',
}

function MedicinesLayout({ onNavigate }) {
  const [searchInput, setSearchInput] = useState('')
  const [searchQuery, setSearchQuery] = useState('')
  const [availability, setAvailability] = useState('All')
  const [sortBy, setSortBy] = useState('name-asc')
  const [currentPage, setCurrentPage] = useState(1)

  const filteredMedicines = useMemo(() => {
    const query = searchQuery.trim().toLowerCase()

    const list = DUMMY_MEDICINES.filter((item) => {
      const matchesSearch =
        !query || item.name.toLowerCase().includes(query)
      const matchesAvailability =
        availability === 'All' || item.availability === availability
      return matchesSearch && matchesAvailability
    })

    const sorted = [...list]
    sorted.sort((a, b) => {
      switch (sortBy) {
        case 'qty-desc':
          return b.quantity - a.quantity
        case 'qty-asc':
          return a.quantity - b.quantity
        case 'mrp-asc':
          return a.mrp - b.mrp
        case 'mrp-desc':
          return b.mrp - a.mrp
        case 'name-asc':
        default:
          return a.name.localeCompare(b.name)
      }
    })

    return sorted
  }, [searchQuery, availability, sortBy])

  const totalPages = Math.max(1, Math.ceil(filteredMedicines.length / PAGE_SIZE))
  const safePage = Math.min(currentPage, totalPages)
  const paginatedMedicines = filteredMedicines.slice(
    (safePage - 1) * PAGE_SIZE,
    safePage * PAGE_SIZE,
  )

  const handleSearchSubmit = (event) => {
    event.preventDefault()
    setSearchQuery(searchInput)
    setCurrentPage(1)
  }

  const handleAvailabilityChange = (event) => {
    setAvailability(event.target.value)
    setCurrentPage(1)
  }

  const handleSortChange = (event) => {
    setSortBy(event.target.value)
    setCurrentPage(1)
  }

  return (
    <div className="medicines-layout">
      <section
        className="medicines-layout__hero"
        aria-labelledby="medicines-heading"
      >
        <div className="medicines-layout__hero-inner">
          <nav
            className="medicines-layout__breadcrumb"
            aria-label="Breadcrumb"
          >
            <button
              type="button"
              className="medicines-layout__crumb-link"
              onClick={() => onNavigate?.('home')}
            >
              Home
            </button>
            <span className="medicines-layout__crumb-sep" aria-hidden="true">
              /
            </span>
            <span className="medicines-layout__crumb-current">Medicines</span>
          </nav>

          <h1 id="medicines-heading" className="medicines-layout__title">
            Medicines Available
          </h1>
          <p className="medicines-layout__subtitle">
            Medicines and medical supplies currently in stock at our pharmacy,
            updated 12 Dec 2026, 06:47 AM.
          </p>
        </div>
      </section>

      <section
        className="medicines-layout__content"
        aria-label="Medicines inventory list"
      >
        <div className="medicines-layout__content-inner">
          <form
            className="medicines-layout__toolbar"
            onSubmit={handleSearchSubmit}
          >
            <div className="medicines-layout__field medicines-layout__field--search">
              <label
                htmlFor="medicine-search"
                className="medicines-layout__field-label"
              >
                Search medicine
              </label>
              <div className="medicines-layout__search-wrap">
                <span
                  className="medicines-layout__search-icon"
                  aria-hidden="true"
                >
                  <svg viewBox="0 0 20 20" fill="none">
                    <circle
                      cx="9"
                      cy="9"
                      r="5.8"
                      stroke="currentColor"
                      strokeWidth="1.6"
                    />
                    <path
                      d="M13.5 13.5L17 17"
                      stroke="currentColor"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                    />
                  </svg>
                </span>
                <input
                  id="medicine-search"
                  type="search"
                  className="medicines-layout__input"
                  placeholder="e.g. Calpol, syrup, injection"
                  value={searchInput}
                  onChange={(event) => {
                    setSearchInput(event.target.value)
                    setSearchQuery(event.target.value)
                    setCurrentPage(1)
                  }}
                />
              </div>
            </div>

            <div className="medicines-layout__field">
              <label
                htmlFor="medicine-availability"
                className="medicines-layout__field-label"
              >
                Availability
              </label>
              <select
                id="medicine-availability"
                className="medicines-layout__select"
                value={availability}
                onChange={handleAvailabilityChange}
              >
                {AVAILABILITY_OPTIONS.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            </div>

            <div className="medicines-layout__field">
              <label
                htmlFor="medicine-sort"
                className="medicines-layout__field-label"
              >
                Sort by
              </label>
              <select
                id="medicine-sort"
                className="medicines-layout__select"
                value={sortBy}
                onChange={handleSortChange}
              >
                {SORT_OPTIONS.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </div>

            <button type="submit" className="medicines-layout__search-btn">
              Search
            </button>
          </form>

          <p className="medicines-layout__count">
            {filteredMedicines.length} of {DUMMY_MEDICINES.length} medicines
          </p>

          <div className="medicines-layout__table-card">
            <div className="medicines-layout__table-wrap">
              <table className="medicines-layout__table">
                <thead>
                  <tr>
                    <th scope="col">MEDICINE</th>
                    <th scope="col">AVAILABILITY</th>
                    <th scope="col" className="is-numeric">
                      QUANTITY
                    </th>
                    <th scope="col" className="is-numeric">
                      MRP
                    </th>
                    <th scope="col" className="is-numeric">
                      PURCHASE RATE
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {paginatedMedicines.length > 0 ? (
                    paginatedMedicines.map((medicine) => (
                      <tr key={medicine.id}>
                        <td className="medicines-layout__name">
                          {medicine.name}
                        </td>
                        <td>
                          <span
                            className={`medicines-layout__badge ${
                              STATUS_CLASS_MAP[medicine.availability] || ''
                            }`}
                          >
                            {medicine.availability}
                          </span>
                        </td>
                        <td className="is-numeric">{medicine.quantity}</td>
                        <td className="is-numeric">
                          &#8377;{medicine.mrp.toFixed(2)}
                        </td>
                        <td className="is-numeric">
                          &#8377;{medicine.purchaseRate.toFixed(2)}
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan={5} className="medicines-layout__empty">
                        No medicines match your current search or availability
                        filter.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>

          <nav
            className="medicines-layout__pagination"
            aria-label="Medicines pagination"
          >
            <button
              type="button"
              className="medicines-layout__page-btn"
              disabled={safePage === 1}
              onClick={() => setCurrentPage((prev) => Math.max(1, prev - 1))}
              aria-label="Previous page"
            >
              &lsaquo; Prev
            </button>

            <div className="medicines-layout__page-numbers">
              {Array.from({ length: totalPages }, (_, index) => {
                const pageNumber = index + 1
                const isActive = pageNumber === safePage

                return (
                  <button
                    key={pageNumber}
                    type="button"
                    className={`medicines-layout__page-num ${
                      isActive ? 'medicines-layout__page-num--active' : ''
                    }`}
                    aria-current={isActive ? 'page' : undefined}
                    onClick={() => setCurrentPage(pageNumber)}
                  >
                    {pageNumber}
                  </button>
                )
              })}
            </div>

            <button
              type="button"
              className="medicines-layout__page-btn"
              disabled={safePage === totalPages}
              onClick={() =>
                setCurrentPage((prev) => Math.min(totalPages, prev + 1))
              }
              aria-label="Next page"
            >
              Next &rsaquo;
            </button>
          </nav>

          <div className="medicines-layout__notice">
            <span className="medicines-layout__notice-icon" aria-hidden="true">
              <svg viewBox="0 0 20 20" fill="none">
                <circle
                  cx="10"
                  cy="10"
                  r="7.5"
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
            <p className="medicines-layout__notice-text">
              Stock and prices come from our pharmacy system and refresh every
              few minutes, so availability can change. Please confirm before
              visiting. Prescription medicines are dispensed only against a
              valid prescription from a registered medical practitioner.
            </p>
          </div>
        </div>
      </section>
    </div>
  )
}

export default MedicinesLayout
