import { FaBook, FaChild } from 'react-icons/fa'
import { GaleriaScroll } from '../components/GaleriaScroll'
import { galeriaImages } from '../data'

export function EscuelaDominicalPage() {
  return (
    <div style={{ marginTop: '80px', padding: '20px' }}>
      <h2 style={{ color: '#2d89ef', marginBottom: '16px' }}>
        <FaBook style={{ marginRight: 8 }} />
        Escuela Dominical
      </h2>
      <p style={{ fontSize: '1.05rem', marginBottom: '20px' }}>
        <FaChild style={{ marginRight: 8, color: '#2d89ef' }} />
        Formando a los más jóvenes en la Palabra de Dios cada domingo.
      </p>
      <GaleriaScroll images={galeriaImages} id="galeria-escuela-dominical" />
    </div>
  )
}
