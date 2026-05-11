import { useCallback, useLayoutEffect, useMemo, useState, type ReactNode } from 'react'
import { THEME_STORAGE_KEY, type ThemeMode } from './constants'
import { ThemeContext } from './themeContext'
import { applyThemeToDocument, getStoredTheme } from './initTheme'

export const ThemeProvider = ({ children }: { children: ReactNode }) => {
  const [theme, setThemeState] = useState<ThemeMode>(() => getStoredTheme())

  useLayoutEffect(() => {
    applyThemeToDocument(theme)
    window.localStorage.setItem(THEME_STORAGE_KEY, theme)
  }, [theme])

  const setTheme = useCallback((next: ThemeMode) => {
    setThemeState(next)
  }, [])

  const value = useMemo(() => ({ theme, setTheme }), [theme, setTheme])

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
}
