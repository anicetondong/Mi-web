import { FaChevronLeft, FaChevronRight, FaTimes } from 'react-icons/fa'

interface LightboxProps {
  images: string[]
  currentIndex: number | null
  onClose: () => void
  onNext: () => void
  onPrev: () => void
}

export function Lightbox({ images, currentIndex, onClose, onNext, onPrev }: LightboxProps) {
  if (currentIndex === null) return null

  return (
    <div
      className="lightbox"
      style={{ display: 'flex' }}
      onClick={(e) => { if (e.target === e.currentTarget) onClose() }}
    >
      <span className="lightbox-close" onClick={onClose}>
        <FaTimes />
      </span>
      <button className="lightbox-arrow left" onClick={onPrev}>
        <FaChevronLeft />
      </button>
      <img
        className="lightbox-img show"
        src={images[currentIndex]}
        alt="Imagen ampliada"
      />
      <button className="lightbox-arrow right" onClick={onNext}>
        <FaChevronRight />
      </button>
    </div>
  )
}
