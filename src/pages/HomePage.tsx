import { useEffect, type ComponentProps } from 'react'
import ArrowUpwardRounded from '@mui/icons-material/ArrowUpwardRounded'
import DirectionsRounded from '@mui/icons-material/DirectionsRounded'
import WhatsApp from '@mui/icons-material/WhatsApp'
import PhoneOutlined from '@mui/icons-material/PhoneOutlined'
import Header from '../components/Header'
import HeroCarousel from '../herocarousel/HeroCarousel'
import Gallery from '../components/Gallery'
import About from './About'
import { callUrl, directionsUrl, studio, whatsappUrl } from '../CONSTANTS'
import { imageSet, imageUrl } from '../images'

export default function HomePage(props: ComponentProps<typeof Header>) {
  const { content } = props
  const chat = whatsappUrl(content.message)

  useEffect(() => {
    const anchor = window.location.hash.slice(1)
    if (anchor) document.getElementById(anchor)?.scrollIntoView({ behavior: 'instant' })
  }, [])

  return (
    <>
      <Header {...props} />
      <main id="main">
        <HeroCarousel content={content} />
        <section id="services" className="section services">
          <div className="wrap">
            <h2 className="section-title">{content.services}</h2>
            <div className="service-grid">
              {content.offerings.map(service => (
                <a key={service.image} href={whatsappUrl(content.askAbout(service.title))}
                  target="_blank" rel="noopener noreferrer" className="service">
                  <img src={imageUrl(service.image)} loading="lazy" alt="" />
                  <div className="service-info">
                    <div>
                      <h3>{service.title}</h3>
                      <p>{service.detail}</p>
                    </div>
                    <span className="service-link"><WhatsApp titleAccess={content.chat} /></span>
                  </div>
                </a>
              ))}
            </div>
            <p className="image-note">{content.imageNote}</p>
          </div>
        </section>
        <Gallery content={content} />
        <About content={content} />
        <section id="contact" className="section contact">
          <div className="wrap">
            <img loading="lazy" width="1200" height="800" src={imageUrl('studio-1200')}
              srcSet={imageSet('studio', [640, 1200])}
              sizes="(max-width: 800px) 90vw, 42vw" alt={content.studioAlt} />
            <div>
              <h2>{content.visit}</h2>
              <address>{content.address},<br />{content.location} {studio.address.postalCode}</address>
              <a className="phone" href={callUrl}><PhoneOutlined />{studio.phone}</a>
              <div className="actions">
                <a className="button gold" href={directionsUrl} target="_blank" rel="noopener noreferrer">
                  <DirectionsRounded />{content.directions}
                </a>
                <a className="button glass" href={chat} target="_blank" rel="noopener noreferrer">
                  <WhatsApp />{content.chat}
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>
      <footer>
        <div className="wrap">
          <span>© {new Date().getFullYear()} {studio.name}</span>
          <a href="#home">{content.back}<ArrowUpwardRounded fontSize="small" /></a>
        </div>
      </footer>
      <a className="floating" href={chat} target="_blank" rel="noopener noreferrer" aria-label={content.chat}>
        <WhatsApp />
      </a>
    </>
  )
}
