import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  FaHome, FaMicrophone, FaImages, FaBible,
  FaBook, FaUser, FaHeart, FaMusic,
  FaVideo, FaGraduationCap, FaQuestionCircle,
  FaBars, FaTimes,
} from 'react-icons/fa'
import { useLanguage } from '../hooks/useLanguage'

interface NavLink {
  to: string
  icon: React.ReactElement
  label: string
}

export function Nav() {
  const [open, setOpen] = useState(false)
  const { t } = useLanguage()

  const links: NavLink[] = [
    { to: '/',                  icon: <FaHome />,           label: t.navInicio },
    { to: '/predicaciones',     icon: <FaMicrophone />,     label: t.navPredicaciones },
    { to: '/galeria',           icon: <FaImages />,         label: t.navGaleria },
    { to: '/servicios',         icon: <FaBible />,          label: t.navServicios },
    { to: '/doctrina',          icon: <FaBook />,           label: t.navSobreNosotros },
    { to: '/pastor',            icon: <FaUser />,           label: t.navPastor },
    { to: '/bodas',             icon: <FaHeart />,          label: 'Bodas' },
    { to: '/cantores',          icon: <FaMusic />,          label: 'Cantores' },
    { to: '/entrevistas',       icon: <FaVideo />,          label: 'Entrevistas' },
    { to: '/escuela-dominical', icon: <FaGraduationCap />,  label: 'Escuela Dominical' },
    { to: '/dudas',             icon: <FaQuestionCircle />, label: t.navOtros },
  ]

  return (
    <nav className="menu menu-sobre-video" style={{margin: 0, padding: 0, width: '100%'}}>
      <button
        className="menu-toggle"
        id="menu-toggle"
        aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
        aria-expanded={open}
        onClick={() => setOpen(prev => !prev)}
      >
        {open ? <FaTimes /> : <FaBars />}
      </button>

      <ul className={`menu-links${open ? ' active' : ''}`} id="menulinks">
        {links.map((link) => (
          <li key={link.to}>
            <Link to={link.to} onClick={() => setOpen(false)}>
              <span className="nav-icon">{link.icon}</span>
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  )
}
