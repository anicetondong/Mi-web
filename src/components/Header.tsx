import { Link } from 'react-router-dom'
import { Language } from '../types'
import { useLanguage } from '../hooks/useLanguage'

export function Header() {
  const { language, setLanguage, t } = useLanguage()

  return (
    <header className="cabecera">
      <div className="logo-titulo-container">
        <div className="logo-container">
          <Link to="/">
            <img src="image/Logo-malaquias4.png" alt="Logo Malaquias 4" className="logo" />
          </Link>
        </div>
        <div className="bienvenida-section">
          <Link to="/" style={{ textDecoration: 'none' }}>
            <h1 className="titulo-iglesia">{t.titulo}</h1>
          </Link>
        </div>
      </div>
      <select
        className="idioma-select"
        value={language}
        onChange={(e) => setLanguage(e.target.value as Language)}
      >
        <option value="es">Español</option>
        <option value="fr">Français</option>
        <option value="en">English</option>
      </select>
    </header>
  )
}
