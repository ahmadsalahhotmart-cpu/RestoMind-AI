"use client";

import {
  createContext,
  type PropsWithChildren,
  useEffect,
  useState,
} from "react";

const THEME_STORAGE_KEY = "rm-theme";

export type Theme = "light" | "dark" | "system";
export type ResolvedTheme = Exclude<Theme, "system">;

export type ThemeContextValue = {
  theme: Theme;
  resolvedTheme: ResolvedTheme;
  setTheme: (theme: Theme) => void;
};

export const ThemeContext = createContext<ThemeContextValue | undefined>(
  undefined
);

function isTheme(value: string): value is Theme {
  return value === "light" || value === "dark" || value === "system";
}

function resolveTheme(theme: Theme, systemIsDark: boolean): ResolvedTheme {
  if (theme === "system") {
    return systemIsDark ? "dark" : "light";
  }

  return theme;
}

export function ThemeProvider({ children }: PropsWithChildren) {
  const [theme, setThemeState] = useState<Theme>("system");
  const [resolvedTheme, setResolvedTheme] = useState<ResolvedTheme>("light");
  const [hasLoadedTheme, setHasLoadedTheme] = useState(false);

  useEffect(() => {
    const storedTheme = window.localStorage.getItem(THEME_STORAGE_KEY);

    setThemeState(storedTheme && isTheme(storedTheme) ? storedTheme : "system");
    setHasLoadedTheme(true);
  }, []);

  useEffect(() => {
    if (!hasLoadedTheme) {
      return;
    }

    const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");

    const applyTheme = (nextTheme: Theme) => {
      const nextResolvedTheme = resolveTheme(nextTheme, mediaQuery.matches);

      setResolvedTheme(nextResolvedTheme);
      document.documentElement.classList.toggle(
        "dark",
        nextResolvedTheme === "dark"
      );
      document.documentElement.style.colorScheme = nextResolvedTheme;

      if (nextTheme === "system") {
        window.localStorage.removeItem(THEME_STORAGE_KEY);
        return;
      }

      window.localStorage.setItem(THEME_STORAGE_KEY, nextTheme);
    };

    const handleSystemThemeChange = (event: MediaQueryListEvent) => {
      if (theme !== "system") {
        return;
      }

      const nextResolvedTheme = event.matches ? "dark" : "light";

      setResolvedTheme(nextResolvedTheme);
      document.documentElement.classList.toggle(
        "dark",
        nextResolvedTheme === "dark"
      );
      document.documentElement.style.colorScheme = nextResolvedTheme;
    };

    applyTheme(theme);
    mediaQuery.addEventListener("change", handleSystemThemeChange);

    return () => {
      mediaQuery.removeEventListener("change", handleSystemThemeChange);
    };
  }, [hasLoadedTheme, theme]);

  return (
    <ThemeContext.Provider
      value={{
        theme,
        resolvedTheme,
        setTheme: setThemeState,
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
}
