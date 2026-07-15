import { useEffect, useState } from 'react'
import DevModeContext from '../hooks/DevModeContext.js'

export default function DevModeProvider({ children }) {
  const [devMode, setDevMode] = useState(() => {
    if (typeof window === 'undefined') return false
    return window.localStorage.getItem('dev-mode') === '1'
  })

  useEffect(() => {
    window.localStorage.setItem('dev-mode', devMode ? '1' : '0')
  }, [devMode])

  const toggleDevMode = () => setDevMode((v) => !v)

  return (
    <DevModeContext.Provider value={{ devMode, toggleDevMode }}>
      {children}
    </DevModeContext.Provider>
  )
}
