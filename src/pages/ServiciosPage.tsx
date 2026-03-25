import { FaMicrophone, FaUsers, FaMusic, FaBook, FaFileAlt } from 'react-icons/fa'
import { Link } from 'react-router-dom'
import { GaleriaScroll } from '../components/GaleriaScroll'
import { galeriaImages, predicadoresServicio } from '../data'
import { GaleriaImage } from '../types'

const predicadoresImages: GaleriaImage[] = predicadoresServicio.map((p) => ({
  src: p.imagen,
  alt: p.nombre,
}))

export function ServiciosPage() {
  return (
    <div style={{ marginTop: '80px' }}>
      <section style={{ padding: '20px' }}>
        <h2 style={{ color: '#2d89ef', marginBottom: '10px' }}>
          <FaMicrophone style={{ marginRight: 8 }} />Predicadores
        </h2>
        <p style={{ marginBottom: '16px' }}>
          <span style={{ color: '#2d89ef', fontWeight: 'bold' }}>El Tabernáculo Malaquias 4 </span>
          <em>dispone de  de 7 Predicadores</em>
        </p>
        <GaleriaScroll images={predicadoresImages} id="galeria-predicadores" />
      </section>

      <section style={{ padding: '20px' }}>
        <h2 style={{ color: '#2d89ef', marginBottom: '10px' }}>
          <FaUsers style={{ marginRight: 8 }} />Diáconos y Porteros
        </h2>
        <p style={{ marginBottom: '16px' }}>
          <span style={{ color: '#2d89ef', fontWeight: 'bold' }}>El Tabernáculo Malaquias 4 </span>
          tiene una junta directiva de Diáconos y ujieres según el orden C.O.D.{' '}
          <a href="#cod" style={{ color: '#fff', backgroundColor: '#2d89ef', padding: '4px 10px', borderRadius: '6px', textDecoration: 'none', fontSize: '0.85rem' }}>
            <FaFileAlt style={{ marginRight: 4 }} />Leer C.O.D.
          </a>
        </p>
        <GaleriaScroll images={galeriaImages} id="galeria-diaconos" />
      </section>

      <section style={{ padding: '20px' }}>
        <h2 style={{ color: '#2d89ef', marginBottom: '10px' }}>
          <FaMusic style={{ marginRight: 8 }} />Coro de Malaquias 4
        </h2>
        <GaleriaScroll images={galeriaImages} id="galeria-corro" />
      </section>

      <section style={{ padding: '20px' }}>
        <h2 style={{ color: '#2d89ef', marginBottom: '10px' }}>
          <FaBook style={{ marginRight: 8 }} />Escuela Dominical
        </h2>
        <p style={{ marginBottom: '12px' }}>
          <Link to="/escuela-dominical" style={{ color: '#2d89ef', fontWeight: 'bold' }}>
            Ver página completa →
          </Link>
        </p>
        <GaleriaScroll images={galeriaImages} id="galeria-escuela" />
      </section>

      <section id="cod" style={{ maxWidth: '900px', margin: '20px auto', padding: '24px', fontFamily: "'Times New Roman', Times, serif", background: '#fff', borderRadius: '12px', boxShadow: '0 2px 8px rgba(0,0,0,0.08)' }}>
        <h2 style={{ color: '#2d89ef', marginBottom: '16px' }}>
          <FaFileAlt style={{ marginRight: 8 }} />Orden de la Iglesia C.O.D. — 63-04
        </h2>
        <p style={{ textAlign: 'justify', lineHeight: '1.8' }}>
          <strong>149.</strong> Ahora,{' '}
          <span style={{ background: 'rgb(221, 255, 0)' }}>los diáconos de la iglesia son los policías de la iglesia.</span>{' '}
          Pero la iglesia no es un lugar de reunión general para compañerismo y jugueteo.
          ¡La iglesia es un santuario de Dios! Si queremos reunirnos el uno con el otro,
          vayamos a nuestras casas. Pero solo para juguetear por toda la iglesia no es
          correcto, hermanos; nosotros venimos aquí, nos quitamos todo eso de la mente.
        </p>
        <p style={{ textAlign: 'justify', lineHeight: '1.8', marginTop: '12px' }}>
          <strong>150.</strong> Miren la manera que acostumbrábamos hacerlo años atrás.
          La Hermana Gertie era la pianista. Yo tenía ujieres en la puerta. Y cuando
          alguien entraba, le mostraban un lugar donde colgar su abrigo, se le daba un
          himnario y le pedían que estuviera en oración. Y luego cuando era tiempo para
          empezar, la Hermana Gertie empezaba la música antes, aun cuando la gente estaba entrando.
        </p>
      </section>
    </div>
  )
}
