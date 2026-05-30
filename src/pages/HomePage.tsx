import { useState } from 'react'
import {
  FaYoutube, FaDownload, FaComments, FaSearch,
  FaMapMarkerAlt, FaCalendarAlt, FaChartBar,
  FaQuoteLeft, FaClipboardList,
} from 'react-icons/fa'
import { Nav } from '../components/Nav';
import { GaleriaScroll } from '../components/GaleriaScroll'
import { ChatWidget } from '../components/ChatWidget'
import { useLanguage } from '../hooks/useLanguage'
import { predicaciones, horarios, estadisticas, testimonios, galeriaImages } from '../data'

export function HomePage() {
  const { t } = useLanguage()
  const [searchTerm, setSearchTerm] = useState('')
  const [formData, setFormData] = useState({ nombre: '', email: '', telefono: '', mensaje: '' })
  const [formSent, setFormSent] = useState(false)

  const filtered = predicaciones.filter(p => {
    if (!searchTerm) return true
    const term = searchTerm.toLowerCase()
    return p.predicador.toLowerCase().includes(term) || p.tema.toLowerCase().includes(term)
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setFormSent(true)
    setTimeout(() => {
      setFormData({ nombre: '', email: '', telefono: '', mensaje: '' })
      setFormSent(false)
    }, 2000)
  }

  return (
    <>
      {/* Hero */}
      <Nav />
     <section className="hero-video"id="inicio" style={{ width: '100%', margin: 0, padding: 0 }}>
  <div className="video-fondo-modern"style={{
      position: 'absolute',
      top: 0, left: 0,
      width: '100%',
      height: '100%',
    }}>
    <img
      src="image/Logo-malaquias4.png"
      alt="Fondo"
      style={{
        width: '100%',
        height: '100%',
        objectFit: "cover",
        objectPosition: 'center center ',
        
      }}
    />
  </div>
</section>
      {/* Predicaciones */}
      <section id="predicaciones" className="fila-videos">
        <h2><FaComments style={{ marginRight: 8 }} />{t.predicaciones}</h2>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', maxWidth: '500px', margin: '0 auto 20px', background: '#fff', padding: '10px 16px', borderRadius: '10px', boxShadow: '0 2px 8px rgba(0,0,0,0.08)' }}>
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
              <h3>{pred.nombre}</h3>
              <p className="tema" style={{ color: '#555' }}>Tema: {pred.tema}</p>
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
              <div className="comentarios-section">
                <button className="btn-comentarios">
                  <FaComments style={{ marginRight: 6 }} />Ver Comentarios ({pred.comentarios})
                </button>
              </div>
            </div>
          ))}
        </div>
        <div style={{ textAlign: 'center', marginTop: '20px' }}>
          <a href="https://www.youtube.com/@tabernaculomalaquias4" target="_blank" rel="noopener noreferrer" className="btn-youtube">
            <FaYoutube size={20} style={{ marginRight: 8 }} />Seguir en YouTube
          </a>
        </div>
      </section>

      {/* Galería */}
      <section id="galeria">
        <h2><FaClipboardList style={{ marginRight: 8 }} />{t.galeria}</h2>
        <GaleriaScroll images={galeriaImages} id="galeria-container" />
      </section>

     <div style={{ display: 'flex', gap: '20px', flexWrap: "wrap" }}>
  {/* Estadísticas */}
  <section id="estadisticas" style={{ flex: 1 }}>
    <h2><FaChartBar style={{ marginRight: 8 }} />Nuestra Iglesia</h2>
    <div className="stats-grid">
      {estadisticas.map((stat) => (
        <div key={stat.label} className="stat-card">
          <h3>{stat.valor}</h3>
          <p>{stat.label}</p>
        </div>
      ))}
    </div>
  </section>

  {/* Horarios */}
  <section id="horarios" style={{ flex: 1 }}>
    <h2><FaCalendarAlt style={{ marginRight: 8 }} />Horarios de Culto</h2>
    <div className="horarios-grid">
      {horarios.map((h) => (
        <div key={h.dia} className="horario-card">
          <h3>{h.dia}</h3>
          <p><strong>Horario:</strong> {h.horario}</p>
          <p>{h.tipo}</p>
        </div>
      ))}
    </div>
  </section>
</div>

      {/* Testimonios */}
      <section id="testimonios">
        <h2><FaQuoteLeft style={{ marginRight: 8 }} />Testimonios</h2>
        <div className="testimonios-grid">
          {testimonios.map((test) => (
            <div key={test.autor} className="testimonio-card">
              <p>"{test.texto}"</p>
              <h4>— {test.autor}</h4>
            </div>
          ))}
        </div>
      </section>

      {/* Ubicación */}
      <section id="ubicacion-mejorada">
        <h2><FaMapMarkerAlt style={{ marginRight: 8 }} />Ubicación y Contacto</h2>
        <div className="ubicacion-container">
          <div className="mapa-grande">
            <iframe
              src="https://www.google.com/maps?q=Bata+Ngolo+Guinea+Ecuatorial&output=embed"
              width="100%" height="400"
              style={{ border: 0, borderRadius: '12px' }}
              allowFullScreen loading="lazy" title="Mapa"
            />
          </div>
          <div className="info-contacto">
            <h3>Encuéntranos</h3>
            <p><strong>Tabernáculo:</strong> Malaquías 4</p>
            <p><strong>Ubicación:</strong> Bata, Guinea Ecuatorial, Ngolo</p>
            <p><strong>Teléfono:</strong> +240 222 391 586</p>
            <p><strong>Email:</strong> <a href="mailto:malaquias43@gmail.com">malaquias43@gmail.com</a></p>
            <p><strong>WhatsApp:</strong> <a href="https://wa.me/240222391586">+240 222 391 586</a></p>
          </div>
        </div>
      </section>

      {/* Registro */}
      <section id="registro">
        <h2><FaClipboardList style={{ marginRight: 8 }} />{t.registro}</h2>
        <form className="registro-form" onSubmit={handleSubmit}>
          <input type="text" placeholder="Nombre Completo" required value={formData.nombre} onChange={(e) => setFormData(prev => ({ ...prev, nombre: e.target.value }))} />
          <input type="email" placeholder="Correo Electrónico" required value={formData.email} onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))} />
          <input type="tel" placeholder="Teléfono" value={formData.telefono} onChange={(e) => setFormData(prev => ({ ...prev, telefono: e.target.value }))} />
          <textarea placeholder="Mensaje (opcional)" rows={4} value={formData.mensaje} onChange={(e) => setFormData(prev => ({ ...prev, mensaje: e.target.value }))} />
          <button type="submit" className="btn-submit">{t.enviar}</button>
          {formSent && <div className="form-success">Registro enviado. ¡Gracias!</div>}
        </form>
      </section>

      <ChatWidget />
    </>
  )
}
