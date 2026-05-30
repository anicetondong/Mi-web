import React from "react";
import { FaSun, FaMoon } from "react-icons/fa";
import { useTheme } from "./providers/teme-provider";

export function ThemeToggle() {
  const { theme, setTheme } = useTheme();

  const toggle = () => setTheme(theme === "light" ? "dark" : "light");

  return (
    <button
      aria-label={
        theme === "light" ? "Activar modo oscuro" : "Activar modo claro"
      }
      title={theme === "light" ? "Modo oscuro" : "Modo claro"}
      className={`theme-toggle ${theme === "dark" ? "is-dark" : "is-light"}`}
      onClick={toggle}
    >
      <span className="toggle-track">
        <span className="toggle-knob" />
      </span>
      <span className="toggle-icon sun">
        <FaSun />
      </span>
      <span className="toggle-icon moon">
        <FaMoon />
      </span>
    </button>
  );
}

export default ThemeToggle;
