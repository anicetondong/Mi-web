import { FaBook, FaCross, FaStar, FaChurch } from 'react-icons/fa'
import React from 'react'

const doctrinas: { icono: React.ReactElement; titulo: string; texto: string }[] = [
  { icono: <FaBook />,   titulo: 'La Doctrina Apostólica',     texto: 'Creemos firmemente en la doctrina Apostólica como el fundamento sólido e inmutable de nuestra fe y práctica cristiana.' },
  { icono: <FaCross />,  titulo: 'La Divinidad de Jesucristo', texto: 'Reconocemos y adoramos a Jesucristo como el único y verdadero Dios, manifestado en diferentes dispensaciones a lo largo de la historia de la salvación.' },
  { icono: <FaStar />,   titulo: 'La Profecía de Malaquias 4', texto: 'Conforme a la promesa establecida en el capítulo 4 del profeta Malaquias, creemos y recibimos a William Marion Branham como el profeta enviado para este tiempo.' },
  { icono: <FaChurch />, titulo: 'El Mensaje de Restauración', texto: 'Confiamos que, por medio del ministerio del profeta William Marion Branham, hemos recibido el mensaje de restauración que nos ha conducido nuevamente a la fe original de los padres Apostólicos.' },
]

export function DoctrinaPage() {
  return (
    <div style={{ marginTop: '80px', padding: '20px', maxWidth: '900px', margin: '80px auto 0' }}>
      <h2 style={{ color: '#2d89ef', marginBottom: '16px' }}>
        <FaBook style={{ marginRight: 8 }} />Sobre Nosotros
      </h2>
      <img src="image/Mal4.jpg" alt="Malaquias 4" style={{ width: '100%', borderRadius: '12px', margin: '20px 0' }} />
      <p style={{ fontSize: '1.05rem', lineHeight: '1.7', marginBottom: '28px' }}>
        Creemos en la Biblia como la Palabra inspirada de Dios y en Jesucristo como nuestro Salvador.
        Nosotros, como Iglesia cristiana evangélica del{' '}
        <span style={{ color: '#2d89ef', fontWeight: 'bold' }}>Mensaje de la Hora</span>,
        declaramos y afirmamos nuestra fe en los siguientes principios fundamentales:
      </p>
      {doctrinas.map((doc) => (
        <div key={doc.titulo} style={{ background: '#fff', borderRadius: '12px', padding: '20px', marginBottom: '16px', boxShadow: '0 2px 8px rgba(0,0,0,0.08)', borderLeft: '4px solid #2d89ef' }}>
          <h3 style={{ color: '#2d89ef', display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
            {doc.icono} {doc.titulo}
          </h3>
          <p style={{ lineHeight: '1.7' }}>{doc.texto}</p>
        </div>
      ))}
    </div>
  )
}
