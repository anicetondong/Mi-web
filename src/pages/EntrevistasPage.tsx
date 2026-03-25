import { FaVideo } from 'react-icons/fa'

export function EntrevistasPage() {
  return (
    <div style={{ marginTop: '80px', padding: '20px', maxWidth: '700px', margin: '80px auto 0', textAlign: 'center' }}>
      <h2 style={{ color: '#2d89ef', marginBottom: '16px' }}>
        <FaVideo style={{ marginRight: 8 }} />
        Entrevistas
      </h2>
      <p style={{ fontSize: '1.05rem', color: '#555' }}>
        Próximamente se publicarán entrevistas con los miembros del Tabernáculo Malaquías 4.
      </p>
    </div>
  )
}
