function StoreLogo({ className = '' }) {
  return (
    <svg
      viewBox="0 0 36 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect
        x="1"
        y="1"
        width="34"
        height="34"
        rx="8"
        fill="#FFFFFF"
        stroke="#0F764F"
        strokeWidth="1.5"
      />
      <path
        d="M15 9.5C15 8.67157 15.6716 8 16.5 8H19.5C20.3284 8 21 8.67157 21 9.5V15H26.5C27.3284 15 28 15.6716 28 16.5V19.5C28 20.3284 27.3284 21 26.5 21H21V26.5C21 27.3284 20.3284 28 19.5 28H16.5C15.6716 28 15 27.3284 15 26.5V21H9.5C8.67157 21 8 20.3284 8 19.5V16.5C8 15.6716 8.67157 15 9.5 15H15V9.5Z"
        fill="#0F764F"
      />
      <path
        d="M17.5 13.5C20.5 13.5 22.5 15.5 22.5 18.5C19.5 18.5 17.5 16.5 17.5 13.5Z"
        fill="#E8F6EF"
      />
    </svg>
  )
}

export default StoreLogo
