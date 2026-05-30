import { useState } from "react";
import { Link } from "react-router-dom";
import {
  FaHome,
  FaMicrophone,
  FaImages,
  FaBible,
  FaBook,
  FaUser,
  FaHeart,
  FaMusic,
  FaVideo,
  FaGraduationCap,
  FaQuestionCircle,
  FaBars,
  FaTimes,
} from "react-icons/fa";
import ThemeToggle from "./ThemeToggle";
import { useLanguage } from "../hooks/useLanguage";

interface NavLink {
  to: string;
  icon: React.ReactElement;
  label: string;
}

export function Nav() {
  const [open, setOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const { t } = useLanguage();

  const mainLinks: NavLink[] = [
    { to: "/", icon: <FaHome />, label: t.navInicio },
    { to: "/predicaciones", icon: <FaMicrophone />, label: t.navPredicaciones },
    { to: "/galeria", icon: <FaImages />, label: t.navGaleria },
    { to: "/servicios", icon: <FaBible />, label: t.navServicios },
    { to: "/doctrina", icon: <FaBook />, label: t.navSobreNosotros },
    { to: "/dudas", icon: <FaQuestionCircle />, label: t.navOtros },
  ];

  const moreLinks: NavLink[] = [
    { to: "/pastor", icon: <FaUser />, label: t.navPastor },
    { to: "/bodas", icon: <FaHeart />, label: "Bodas" },
    { to: "/cantores", icon: <FaMusic />, label: "Cantores" },
    { to: "/entrevistas", icon: <FaVideo />, label: "Entrevistas" },
    {
      to: "/escuela-dominical",
      icon: <FaGraduationCap />,
      label: "Escuela Dominical",
    },
  ];

  return (
    <nav
      className="menu menu-sobre-video"
      style={{ margin: 0, padding: 0, width: "100%" }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 8,
          paddingLeft: 12,
        }}
      >
        <ThemeToggle />
      </div>
      {/* Botón hamburguesa móvil */}
      <button
        className="menu-toggle"
        id="menu-toggle"
        aria-label={open ? "Cerrar menú" : "Abrir menú"}
        aria-expanded={open}
        onClick={() => setOpen((prev) => !prev)}
      >
        {open ? <FaTimes /> : <FaBars />}
      </button>

      <ul className={`menu-links${open ? " active" : ""}`} id="menulinks">
        {/* Links principales */}
        {mainLinks.map((link) => (
          <li key={link.to}>
            <Link to={link.to} onClick={() => setOpen(false)}>
              <span className="nav-icon">{link.icon}</span>
              {link.label}
            </Link>
          </li>
        ))}

        {/* Botón "Más" solo en desktop */}
        <li className="more-menu-desktop">
          <button
            className="more-btn"
            onClick={() => setMoreOpen((prev) => !prev)}
          >
            <FaBars />
          </button>
          {moreOpen && (
            <ul className="more-dropdown">
              {moreLinks.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    onClick={() => {
                      setMoreOpen(false);
                    }}
                  >
                    <span className="nav-icon">{link.icon}</span>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </li>

        {/* Links extra visibles solo en móvil */}
        {moreLinks.map((link) => (
          <li key={`mob-${link.to}`} className="more-menu-mobile">
            <Link to={link.to} onClick={() => setOpen(false)}>
              <span className="nav-icon">{link.icon}</span>
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
