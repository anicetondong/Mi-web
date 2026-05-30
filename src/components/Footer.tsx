import { Link } from 'react-router-dom'
import {
  FaFacebookF, FaYoutube, FaInstagram, FaWhatsapp,
  FaEnvelope, FaHome, FaMicrophone, FaImages,
  FaServer,
  FaBible,
} from 'react-icons/fa'
import { useLanguage } from '../hooks/useLanguage'
import { FaBook } from 'react-icons/fa';

export function Footer() {
  const { t } = useLanguage()

  return (
    <footer>
      <div className="footer-inner">
        <div className="footer-brand">
          <Link to="/">
            <img src="image/Logo-malaquias4.png" alt="Logo Malaquías 4" className="footer-logo" />
          </Link>
        </div>

        <div className="footer-links">
          <div>
            <h4>Enlaces</h4>
            <ul>
              <li><Link to="/"><FaBook style={{ marginRight: 6 }} />Inicio</Link></li>
              <li><Link to="/predicaciones"><FaMicrophone style={{ marginRight: 6 }} />Predicaciones</Link></li>
              <li><Link to="/galeria"><FaImages style={{ marginRight: 6 }} />Galería</Link></li>
              <li><Link to="/servicios"><FaBible style={{marginRight: 6 }} /> Servicios</Link></li>

            </ul>
          </div>

          <div>
            <h4>Contacto</h4>
            <ul>
              <li>
                <a href="https://wa.me/240222391586" target="_blank" rel="noopener noreferrer">
                  <FaWhatsapp style={{ color: '#25D366', marginRight: 6 }} />WhatsApp
                </a>
              </li>
              <li>
                <a href="mailto:malaquias43@gmail.com">
                  <FaEnvelope style={{ color: '#ea4335', marginRight: 6 }} />malaquias43@gmail.com
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4>Síguenos</h4>
            <div className="footer-social">
              <a href="https://www.facebook.com/tabernaculomalaquias4" target="_blank" rel="noopener noreferrer" aria-label="Facebook">
                <FaFacebookF style={{ color: '#1877f2' }} />
              </a>
              <a href="https://www.youtube.com/@tabernaculomalaquias4" target="_blank" rel="noopener noreferrer" aria-label="YouTube">
                <FaYoutube style={{ color: '#ff0000' }} />
              </a>
              <a href="https://www.instagram.com/tabernaculomalaquias4" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
                <FaInstagram style={{ color: '#e1306c' }} />
              </a>
              <a href="https://wa.me/240222445566" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp">
                <FaWhatsapp style={{ color: '#25D366' }} />
              </a>
            </div>
          </div>
        </div>

        <p style={{ marginTop: '20px', textAlign: 'center' }}>{t.footer}</p>
      </div>
    </footer>
  )
}
