import { useState } from 'react'
import { FaSearch, FaDownload, FaMicrophone } from 'react-icons/fa'
import { predicaciones } from '../data'

export function PredicacionesPage() {
  const [searchTerm, setSearchTerm] = useState('')

  const filtered = predicaciones.filter((p) => {
    if (!searchTerm) return true
    const term = searchTerm.toLowerCase()
    return p.predicador.toLowerCase().includes(term) || p.tema.toLowerCase().includes(term)
  })

  return (
    <div style={{ marginTop: '80px', padding: '20px' }}>
      <h2 style={{ color: '#2d89ef', textAlign: 'center', marginBottom: '16px' }}>
        <FaMicrophone style={{ marginRight: 8 }} />
        Predicaciones Grabadas
      </h2>
      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', maxWidth: '500px', margin: '0 auto 24px', background: '#fff', padding: '10px 16px', borderRadius: '10px', boxShadow: '0 2px 8px rgba(0,0,0,0.08)' }}>
        <FaSearch color="#2d89ef" />
        <input
          type="text"
          placeholder="Buscar por tema o predicador..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          style={{ flex: 1, border: 'none', outline: 'none', fontSize: '1rem' }}
        />
      </div>
      <div className="predicaciones-grid">
        {filtered.map((pred) => (
          <div key={pred.id} className="predicacion-card">
            <img src={pred.imagen} alt={pred.nombre} />
            <h3><FaMicrophone style={{ marginRight: 6, color: '#2d89ef' }} />{pred.nombre}</h3>
            <p style={{ color: '#555', marginBottom: '10px' }}>Tema: {pred.tema}</p>
            <a href={pred.audio} download className="btn-descargar">
              <FaDownload style={{ marginRight: 6 }} />Descargar Audio
            </a>
            <iframe
              src={`https://www.youtube.com/embed/${pred.youtubeId}`}
              title={`Predicación ${pred.nombre}`}
              frameBorder="0"
              allowFullScreen
              loading="lazy"
            />
          </div>
        ))}
      </div>
    </div>
  )
}
