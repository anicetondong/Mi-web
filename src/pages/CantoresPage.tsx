import { FaMusic, FaMicrophone } from 'react-icons/fa'

export function CanoresPage() {
  return (
    <div style={{ marginTop: '80px', padding: '20px', maxWidth: '800px', margin: '80px auto 0' }}>
      <h2 style={{ color: '#2d89ef', marginBottom: '16px' }}>
        <FaMusic style={{ marginRight: 8 }} />
        Pequeña Manada
      </h2>
      <p style={{ fontSize: '1.1rem', lineHeight: '1.7' }}>
        <FaMicrophone style={{ marginRight: 8, color: '#2d89ef' }} />
        El tabernáculo Malaquias 4 dispone de múltiples cantores y coristas
        dedicados a la alabanza y adoración a Dios.
      </p>
    </div>
  )
}
