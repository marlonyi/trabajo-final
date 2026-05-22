import { createContext, useContext, useEffect, useState } from "react";

/**
 * Sistema de temas con 3 paletas:
 *   - cosmic: violeta/azul oscuro (default)
 *   - paper:  estilo "cuaderno matemático" claro/sepia
 *   - ocean:  cyan/teal sobre fondo profundo
 *
 * El tema se aplica como atributo `data-theme` en <html> y las variables CSS
 * en index.css se encargan del resto.
 */

const THEMES = ["cosmic", "ocean", "paper"];
const STORAGE_KEY = "numintegrate-theme";

const ThemeContext = createContext({
  theme: "cosmic",
  setTheme: () => {},
  themes: THEMES,
});

export function ThemeProvider({ children }) {
  const [theme, setThemeState] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved && THEMES.includes(saved)) return saved;
    } catch {
      /* SSR or blocked storage */
    }
    return "cosmic";
  });

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    // mantener .dark para tailwind dark: prefijos (todos los temas son "dark mode")
    if (theme === "paper") {
      document.documentElement.classList.remove("dark");
    } else {
      document.documentElement.classList.add("dark");
    }
    try {
      localStorage.setItem(STORAGE_KEY, theme);
    } catch {
      /* noop */
    }
  }, [theme]);

  function setTheme(t) {
    if (THEMES.includes(t)) setThemeState(t);
  }

  return (
    <ThemeContext.Provider value={{ theme, setTheme, themes: THEMES }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  return useContext(ThemeContext);
}

export const THEME_META = {
  cosmic: { label: "Cosmic", icon: "🌌", desc: "Violeta espacial" },
  paper: { label: "Paper", icon: "📝", desc: "Cuaderno de cálculo" },
  ocean: { label: "Ocean", icon: "🌊", desc: "Cyan profundo" },
};
