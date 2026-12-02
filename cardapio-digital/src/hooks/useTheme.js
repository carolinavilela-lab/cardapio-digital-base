import { useState, useEffect } from 'react'

const STORAGE_KEY = 'cardapio-theme'

function readTheme() {
  try {
    return localStorage.getItem(STORAGE_KEY) === 'dark' ? 'dark' : 'light'
  } catch {
    return 'light'
  }
}

// Preferência de tema do cardápio (claro/escuro), lembrada no navegador.
export function useTheme() {
  const [theme, setTheme] = useState(readTheme)

  useEffect(() => {
    try { localStorage.setItem(STORAGE_KEY, theme) } catch { /* sem storage */ }
  }, [theme])

  const toggleTheme = () => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))
  return { theme, isDark: theme === 'dark', toggleTheme }
}
