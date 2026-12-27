import { createContext, useEffect, useState } from 'react'

export const MotionPaused = createContext(false)
const query = '(prefers-reduced-motion: reduce)'

export function useMotionPreference() {
  const [paused, setPaused] = useState(() => typeof window !== 'undefined' && matchMedia(query).matches)
  useEffect(() => {
    const media = matchMedia(query)
    const change = () => setPaused(media.matches)
    media.addEventListener('change', change)
    return () => media.removeEventListener('change', change)
  }, [])
  return [paused, setPaused] as const
}
