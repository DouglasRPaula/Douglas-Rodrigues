import useDevMode from '../hooks/useDevMode.jsx'

export default function DevModeToggle({ className = '' }) {
  const { devMode, toggleDevMode } = useDevMode()

  return (
    <button
      onClick={toggleDevMode}
      aria-pressed={devMode}
      title="Alternar Dev Mode"
      className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full border font-mono text-[11px] tracking-wide transition-colors ${
        devMode
          ? 'border-cyan text-cyan bg-cyan/10'
          : 'border-line text-mist hover:text-fog hover:border-mist'
      } ${className}`}
    >
      <span
        className={`w-1.5 h-1.5 rounded-full transition-colors ${
          devMode ? 'bg-cyan animate-pulse' : 'bg-mist/50'
        }`}
      />
      {'</>'} Dev Mode
    </button>
  )
}
