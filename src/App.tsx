import { useEffect, useState } from 'react'
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { createTheme, ThemeProvider } from '@mui/material/styles'
import CssBaseline from '@mui/material/CssBaseline'
import HomePage from './pages/HomePage'
import { studio } from './CONSTANTS'
import { getContent, type Language } from './content'
import './App.css'

const theme = createTheme({
  palette: {
    primary: { main: '#29166f' },
    secondary: { main: '#e93773' },
    background: { default: '#fff9f2' },
    text: { primary: '#251b43' },
  },
  typography: { fontFamily: 'Poppins, "Noto Sans Tamil", "Segoe UI", sans-serif' },
})

const business = JSON.stringify({
  '@context': 'https://schema.org',
  '@type': 'LocalBusiness',
  name: studio.name,
  telephone: studio.phone,
  foundingDate: studio.founded,
  founder: { '@type': 'Person', name: 'Sasikumar' },
  address: { '@type': 'PostalAddress', ...studio.address },
})

const translations = { en: getContent('en'), ta: getContent('ta') }

function savedLanguage(): Language {
  try {
    return localStorage.getItem('studio-language') === 'ta' ? 'ta' : 'en'
  } catch {
    return 'en'
  }
}

export default function App() {
  const [language, setLanguage] = useState(savedLanguage)
  const content = translations[language]

  useEffect(() => {
    document.documentElement.lang = language
    document.title = content.title
    document.querySelector('meta[property="og:title"]')?.setAttribute('content', content.title)
    document.querySelectorAll('meta[name="description"],meta[property="og:description"]')
      .forEach(meta => meta.setAttribute('content', content.description))
    try {
      localStorage.setItem('studio-language', language)
    } catch {
      // The language switch also works when browser storage is disabled.
    }
  }, [content, language])

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <script type="application/ld+json">{business}</script>
      <BrowserRouter basename={import.meta.env.BASE_URL}>
        <Routes>
          <Route path="/" element={<HomePage content={content} language={language} onLanguage={setLanguage} />} />
          <Route path="/about" element={<Navigate to="/#about" replace />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </ThemeProvider>
  )
}
