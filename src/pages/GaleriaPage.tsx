import { FaImages } from 'react-icons/fa'
import { GaleriaScroll } from '../components/GaleriaScroll'
import { galeriaImages } from '../data'

export function GaleriaPage() {
  return (
    <div style={{ marginTop: '80px', padding: '20px' }}>
      <h2 style={{ color: '#2d89ef', textAlign: 'center', marginBottom: '8px' }}>
        <FaImages style={{ marginRight: 8 }} />Galería
      </h2>
      <h3 style={{ color: 'rgb(224, 224, 240)', textAlign: 'center', marginBottom: '20px', background: '#2d89ef', justifyContent: 'center',  }}>
        FAMILIA MALAQUIAS 4 — Bata Ngolo
      </h3>
      <GaleriaScroll images={galeriaImages} id="galeria-container" />
    </div>
  )
}
