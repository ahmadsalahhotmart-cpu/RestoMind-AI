"use client";

import {
  createContext,
  type PropsWithChildren,
  useEffect,
  useState,
} from "react";

import {
  type AppLocale,
  DEFAULT_DIRECTION,
  DEFAULT_LOCALE,
  type Direction,
  getDirectionFromLocale,
  getLocaleForDirection,
  isDirection,
  isSupportedLocale,
} from "@/lib/i18n/direction";

const LOCALE_STORAGE_KEY = "rm-locale";
const DIRECTION_STORAGE_KEY = "rm-direction";

export type DirectionContextValue = {
  locale: AppLocale;
  direction: Direction;
  setLocale: (locale: AppLocale) => void;
  setDirection: (direction: Direction) => void;
};

export const DirectionContext =
  createContext<DirectionContextValue | undefined>(undefined);

export function DirectionProvider({ children }: PropsWithChildren) {
  const [locale, setLocaleState] = useState<AppLocale>(DEFAULT_LOCALE);
  const [direction, setDirectionState] =
    useState<Direction>(DEFAULT_DIRECTION);
  const [hasLoadedPreference, setHasLoadedPreference] = useState(false);

  useEffect(() => {
    const storedLocale = window.localStorage.getItem(LOCALE_STORAGE_KEY);
    const storedDirection = window.localStorage.getItem(DIRECTION_STORAGE_KEY);
    const nextLocale =
      storedLocale && isSupportedLocale(storedLocale)
        ? storedLocale
        : DEFAULT_LOCALE;
    const nextDirection =
      storedDirection && isDirection(storedDirection)
        ? storedDirection
        : getDirectionFromLocale(nextLocale);

    setLocaleState(nextLocale);
    setDirectionState(nextDirection);
    setHasLoadedPreference(true);
  }, []);

  useEffect(() => {
    if (!hasLoadedPreference) {
      return;
    }

    document.documentElement.lang = locale;
    document.documentElement.dir = direction;
    window.localStorage.setItem(LOCALE_STORAGE_KEY, locale);
    window.localStorage.setItem(DIRECTION_STORAGE_KEY, direction);
  }, [direction, hasLoadedPreference, locale]);

  const setLocale = (nextLocale: AppLocale) => {
    setLocaleState(nextLocale);
    setDirectionState(getDirectionFromLocale(nextLocale));
  };

  const setDirection = (nextDirection: Direction) => {
    setDirectionState(nextDirection);
    setLocaleState(getLocaleForDirection(nextDirection));
  };

  return (
    <DirectionContext.Provider
      value={{
        locale,
        direction,
        setLocale,
        setDirection,
      }}
    >
      {children}
    </DirectionContext.Provider>
  );
}
