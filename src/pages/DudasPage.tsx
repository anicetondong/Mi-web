import { FaEnvelope, FaWhatsapp, FaQuestionCircle, FaPhone } from 'react-icons/fa'

export function DudasPage() {
  return (
    <div style={{ marginTop: '80px', padding: '20px', maxWidth: '700px', margin: '80px auto 0' }}>
      <h2 style={{ color: '#2d89ef', marginBottom: '16px' }}>
        <FaQuestionCircle style={{ marginRight: 8 }} />
        Dudas y Contacto
      </h2>
      <p style={{ fontSize: '1.05rem', marginBottom: '24px', color: '#555' }}>
        ¿Tienes preguntas sobre nuestras predicaciones? Contáctanos:
      </p>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
        <a href="mailto:malaquias43@gmail.com" style={{ display: 'flex', alignItems: 'center', gap: '14px', background: '#fff', padding: '18px', borderRadius: '12px', boxShadow: '0 2px 8px rgba(0,0,0,0.08)', textDecoration: 'none', color: '#222' }}>
          <FaEnvelope size={26} color="#ea4335" />
          <div>
            <p style={{ fontWeight: 'bold', margin: 0 }}>Correo Electrónico</p>
            <p style={{ margin: 0, color: '#555' }}>malaquias43@gmail.com</p>
          </div>
        </a>
        <a href="https://wa.me/240222391586" target="_blank" rel="noopener noreferrer" style={{ display: 'flex', alignItems: 'center', gap: '14px', background: '#fff', padding: '18px', borderRadius: '12px', boxShadow: '0 2px 8px rgba(0,0,0,0.08)', textDecoration: 'none', color: '#222' }}>
          <FaWhatsapp size={26} color="#25D366" />
          <div>
            <p style={{ fontWeight: 'bold', margin: 0 }}>WhatsApp</p>
            <p style={{ margin: 0, color: '#555' }}>+240 222 391 586</p>
          </div>
        </a>
        <a href="tel:+240222391586" style={{ display: 'flex', alignItems: 'center', gap: '14px', background: '#fff', padding: '18px', borderRadius: '12px', boxShadow: '0 2px 8px rgba(0,0,0,0.08)', textDecoration: 'none', color: '#222' }}>
          <FaPhone size={26} color="#2d89ef" />
          <div>
            <p style={{ fontWeight: 'bold', margin: 0 }}>Teléfono</p>
            <p style={{ margin: 0, color: '#555' }}>+240 222 391 586</p>
          </div>
        </a>
      </div>
    </div>
  )
}
