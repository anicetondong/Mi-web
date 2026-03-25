import { useState, useCallback, useEffect } from 'react'

export function useLightbox(images: string[]) {
  const [currentIndex, setCurrentIndex] = useState<number | null>(null)

  const open = useCallback((index: number) => setCurrentIndex(index), [])
  const close = useCallback(() => setCurrentIndex(null), [])

  const showNext = useCallback(() => {
    setCurrentIndex(prev => prev === null ? 0 : (prev + 1) % images.length)
  }, [images.length])

  const showPrev = useCallback(() => {
    setCurrentIndex(prev => prev === null ? 0 : (prev - 1 + images.length) % images.length)
  }, [images.length])

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (currentIndex === null) return
      if (e.key === 'Escape')     close()
      if (e.key === 'ArrowRight') showNext()
      if (e.key === 'ArrowLeft')  showPrev()
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [currentIndex, close, showNext, showPrev])

  return { currentIndex, open, close, showNext, showPrev, isOpen: currentIndex !== null }
}
