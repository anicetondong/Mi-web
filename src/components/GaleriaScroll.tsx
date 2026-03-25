import { GaleriaImage } from '../types'
import { useLightbox } from '../hooks/useLightbox'
import { Lightbox } from './Lightbox'

interface GaleriaScrollProps {
  images: GaleriaImage[]
  id?: string
}

export function GaleriaScroll({ images, id }: GaleriaScrollProps) {
  const srcs = images.map(img => img.src)
  const { currentIndex, open, close, showNext, showPrev } = useLightbox(srcs)

  return (
    <>
      <div className="galeria-container" id={id}>
        {images.map((img, index) => (
          <img
            key={img.src + index}
            src={img.src}
            alt={img.alt}
            onClick={() => open(index)}
          />
        ))}
      </div>
      <Lightbox
        images={srcs}
        currentIndex={currentIndex}
        onClose={close}
        onNext={showNext}
        onPrev={showPrev}
      />
    </>
  )
}
