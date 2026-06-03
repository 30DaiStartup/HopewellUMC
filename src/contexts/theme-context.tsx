"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";

export type SiteTheme = "blue" | "christmas";

const STORAGE_KEY = "hopewell-theme";

interface ThemeContextValue {
  theme: SiteTheme;
  setTheme: (theme: SiteTheme) => void;
  toggleTheme: () => void;
}

const ThemeContext = createContext<ThemeContextValue | undefined>(undefined);

/**
 * Applies (or removes) the `christmas` class on the document root. The blue
 * theme is the absence of this class, so the original styling is always one
 * class toggle away from being restored.
 */
function applyTheme(theme: SiteTheme) {
  if (typeof document === "undefined") return;
  document.documentElement.classList.toggle("christmas", theme === "christmas");
}

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  // Default to the Christmas theme so the demo is visible on load. The layout
  // renders `class="christmas"` on <html> to match this on the server.
  const [theme, setThemeState] = useState<SiteTheme>("christmas");

  // Reconcile with any previously saved preference once we're on the client.
  useEffect(() => {
    const stored = window.localStorage.getItem(STORAGE_KEY) as SiteTheme | null;
    if (stored === "blue" || stored === "christmas") {
      setThemeState(stored);
      applyTheme(stored);
    } else {
      applyTheme("christmas");
    }
  }, []);

  const setTheme = useCallback((next: SiteTheme) => {
    setThemeState(next);
    applyTheme(next);
    window.localStorage.setItem(STORAGE_KEY, next);
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme(theme === "christmas" ? "blue" : "christmas");
  }, [theme, setTheme]);

  return (
    <ThemeContext.Provider value={{ theme, setTheme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) {
    throw new Error("useTheme must be used within a ThemeProvider");
  }
  return ctx;
}
