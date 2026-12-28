import { useEffect, useRef, useState } from 'react'
import MenuRounded from '@mui/icons-material/MenuRounded'
import CloseRounded from '@mui/icons-material/CloseRounded'
import LanguageRounded from '@mui/icons-material/LanguageRounded'
import CallRounded from '@mui/icons-material/CallRounded'
import { callUrl, studio } from '../CONSTANTS'
import { imageUrl } from '../images'
import type { Content, Language } from '../content'

type Props = {
  content: Content
  language: Language
  onLanguage: (language: Language) => void
}

export default function Header({ content, language, onLanguage }: Props) {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('home')
  const toggle = useRef<HTMLButtonElement>(null)
  const switchTo = language === 'en' ? 'ta' : 'en'
  const { nav } = content

  useEffect(() => {
    const sections = Object.keys(nav).map(id => document.getElementById(id))
    function update() {
      const atEnd = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2
      const current = sections.findLast(section => section && section.getBoundingClientRect().top <= 120)
      setActive(atEnd ? 'contact' : current?.id ?? 'home')
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    return () => window.removeEventListener('scroll', update)
  }, [nav])

  return (
    <header onKeyDown={event => {
      if (event.key === 'Escape' && open) {
        setOpen(false)
        toggle.current?.focus()
      }
    }} onBlur={event => {
      if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false)
    }}>
      <a className="skip" href="#main">{content.skip}</a>
      <div className="wrap header-inner">
        <a href="#home" className="brand" onClick={() => setOpen(false)} aria-label={studio.name}>
          <img width="60" height="47" src={imageUrl('logo-160')} alt="" />
          <span>Happy<small>Digital Studio</small></span>
        </a>
        <button ref={toggle} className="toggle" aria-controls="navigation" aria-expanded={open}
          aria-label={open ? content.close : content.menu} onClick={() => setOpen(!open)}>
          {open ? <CloseRounded /> : <MenuRounded />}
        </button>
        <nav id="navigation" className={open ? 'open' : ''}>
          {Object.entries(nav).map(([id, label]) => (
            <a key={id} href={'#' + id} aria-current={active === id ? 'location' : undefined}
              onClick={() => setOpen(false)}>{label}</a>
          ))}
        </nav>
        <div className="header-actions">
          <button lang={switchTo} className="language" onClick={() => { onLanguage(switchTo); setOpen(false) }}>
            <LanguageRounded />{switchTo === 'ta' ? 'தமிழ்' : 'English'}
          </button>
          <a className="button purple" href={callUrl} aria-label={content.call}>
            <CallRounded /><span>{content.call}</span>
          </a>
        </div>
      </div>
    </header>
  )
}
