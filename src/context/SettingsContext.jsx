import { createContext, useContext, useEffect, useState } from 'react'
import { ThemeProvider, createGlobalStyle } from 'styled-components'
import { dict } from '../data/i18n'

const themes = {
  light: { bg: '#f2f6f5', card: '#ffffff', text: '#14201e', muted: '#5f7370', primary: '#0f766e', accent: '#f59e0b', border: '#dce6e4' },
  dark: { bg: '#0d1514', card: '#16211f', text: '#e8f1ef', muted: '#8da29f', primary: '#2dd4bf', accent: '#fbbf24', border: '#243431' },
}

const SettingsContext = createContext(null)

export const useSettings = () => useContext(SettingsContext)

export const SettingsProvider = ({ children }) => {
  const [mode, setMode] = useState(localStorage.getItem('mode') || 'light')
  const [lang, setLang] = useState(localStorage.getItem('lang') || 'ru')

  useEffect(() => localStorage.setItem('mode', mode), [mode])
  useEffect(() => localStorage.setItem('lang', lang), [lang])

  const t = (key) => dict[lang][key] || key

  return (
    <SettingsContext.Provider value={{ mode, setMode, lang, setLang, t }}>
      <ThemeProvider theme={themes[mode]}>
        <GlobalStyle />
        {children}
      </ThemeProvider>
    </SettingsContext.Provider>
  )
}

const GlobalStyle = createGlobalStyle`
  * { box-sizing: border-box; }
  body { margin: 0; font-family: 'Manrope', system-ui, sans-serif; background: ${(p) => p.theme.bg}; color: ${(p) => p.theme.text}; }
  a { color: ${(p) => p.theme.primary}; }
  :focus-visible { outline: 2px solid ${(p) => p.theme.accent}; outline-offset: 2px; }
`
