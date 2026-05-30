import React, { createContext, useContext, useEffect, useState } from "react";

type Theme = "light" | "dark";

interface ThemeContext {
  theme: Theme;
  setTheme: (theme: Theme) => void;
}

interface ThemeProvider {
  children: React.ReactNode;
}

const ThemeContext = createContext<ThemeContext | undefined>(undefined);

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error("useTheme debe usarse dentro de ThemeProvider");
  return ctx;
}

export function ThemeProvider({ children }: ThemeProvider) {
  const [theme, setTheme] = useState<Theme>(
    () => (localStorage.getItem("app-theme") as Theme) || "light",
  );

  useEffect(() => {
    const saveTheme = localStorage.getItem("app-theme") as Theme | null;
    if (theme === saveTheme) return;
    // Ensure only one theme class is present on <html>
    if (theme === "light") {
      document.documentElement.classList.remove("dark");
      document.documentElement.classList.add("light");
    } else {
      document.documentElement.classList.remove("light");
      document.documentElement.classList.add("dark");
    }
    localStorage.setItem("app-theme", theme);
  }, [theme]);

  return (
    <ThemeContext.Provider
      value={{
        theme: theme as Theme,
        setTheme,
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
}
