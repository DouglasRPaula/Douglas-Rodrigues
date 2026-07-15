export default function LinkedinIcon({ size = 18, className = '' }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M4.5 8.5h3v11h-3z" />
      <circle cx="6" cy="4.75" r="1.75" />
      <path d="M10.5 19.5v-11h3v1.6" />
      <path d="M13.5 10.1a3.6 3.6 0 0 1 6 2.65v6.75h-3v-6.2a1.6 1.6 0 0 0-3.2 0v6.2h-3" />
    </svg>
  )
}
