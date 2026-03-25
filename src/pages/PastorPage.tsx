import { FaUser } from 'react-icons/fa'
import { GaleriaScroll } from '../components/GaleriaScroll'
import { pastorAlbum } from '../data'

export function PastorPage() {
  return (
    <div style={{ marginTop: '80px' }}>
      <section style={{ padding: '20px', textAlign: 'center' }}>
        <h2 style={{ color: '#2d89ef', marginBottom: '12px' }}>
          <FaUser style={{ marginRight: 8 }} />Acerca del Pastor
        </h2>
        <p style={{ fontSize: '1.05rem', maxWidth: '700px', margin: '0 auto 24px' }}>
          El pastor de la Iglesia Malaquías 4 es un siervo entregado a la enseñanza
          de la verdad revelada en las Escrituras.
        </p>
        <div className="pastor-imagen">
          <img src="image/Pas.jpg" alt="Pastor Jacinto Mba Micha" />
          <p style={{ fontWeight: 'bold', color: '#fff', backgroundColor: '#2d89ef', borderRadius: '26px', fontSize: '1rem', padding: '8px 20px', display: 'inline-block', marginTop: '10px' }}>
            RV JACINTO MBA MICHA
          </p>
        </div>
      </section>
      <section style={{ padding: '20px' }}>
        <h2 style={{ color: '#2d89ef', textAlign: 'center', marginBottom: '16px' }}>
          Álbum del Pastor
        </h2>
        <GaleriaScroll images={pastorAlbum} id="galeria-pastor-container" />
      </section>
    </div>
  )
}
