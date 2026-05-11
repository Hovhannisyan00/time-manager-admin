import { THEME_STORAGE_KEY, type ThemeMode } from './constants'

export const getStoredTheme = (): ThemeMode => {
  if (typeof window === 'undefined') {
    return 'light'
  }

  const stored = window.localStorage.getItem(THEME_STORAGE_KEY)
  if (stored === 'dark' || stored === 'light') {
    return stored
  }

  if (window.matchMedia?.('(prefers-color-scheme: dark)').matches) {
    return 'dark'
  }

  return 'light'
}

export const applyThemeToDocument = (theme: ThemeMode) => {
  document.documentElement.dataset.theme = theme
}

/** Call once before React mounts to reduce theme flash. */
export const initThemeFromStorage = () => {
  applyThemeToDocument(getStoredTheme())
}
