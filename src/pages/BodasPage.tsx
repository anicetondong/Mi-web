import { FaHeart } from 'react-icons/fa'
import { GaleriaScroll } from '../components/GaleriaScroll'
import { bodas } from '../data'

export function BodasPage() {
  return (
    <div style={{ marginTop: '80px', padding: '20px' }}>
      <h2 style={{ color: '#2d89ef', marginBottom: '24px' }}>
        <FaHeart style={{ marginRight: 8, color: '#e74c3c' }} />
        Secciones de Bodas
      </h2>
      {bodas.map((boda) => (
        <div key={boda.nombre} style={{ marginBottom: '40px', background: '#fff', borderRadius: '12px', padding: '20px', boxShadow: '0 2px 8px rgba(0,0,0,0.08)' }}>
          <h3 style={{ color: '#2d89ef', marginBottom: '12px' }}>
            <FaHeart style={{ marginRight: 6, color: '#e74c3c' }} />
            {boda.nombre}
          </h3>
          <GaleriaScroll images={boda.imagenes} />
        </div>
      ))}
    </div>
  )
}
