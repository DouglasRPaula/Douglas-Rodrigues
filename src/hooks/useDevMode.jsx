import { useContext } from 'react'
import DevModeContext from './DevModeContext.js'

export default function useDevMode() {
  const ctx = useContext(DevModeContext)
  if (!ctx) throw new Error('useDevMode must be used within a DevModeProvider')
  return ctx
}
