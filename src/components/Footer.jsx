import { profile } from '../data.js'

export default function Footer() {
  return (
    <footer className="border-t border-line px-6 py-8">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3 text-xs font-mono text-mist">
        <p>© {new Date().getFullYear()} {profile.name}</p>
        <p>Construído com React · Three.js · Tailwind CSS</p>
      </div>
    </footer>
  )
}
