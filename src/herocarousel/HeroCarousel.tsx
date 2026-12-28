import { useRef, useState } from 'react'
import ArrowForwardRounded from '@mui/icons-material/ArrowForwardRounded'
import WhatsApp from '@mui/icons-material/WhatsApp'
import PhotoControls from '../components/PhotoControls'
import type { Content } from '../content'
import { whatsappUrl } from '../CONSTANTS'
import { imageSet, imageUrl } from '../images'

export default function HeroCarousel({ content }: { content: Content }) {
  const [index, setIndex] = useState(0)
  const touch = useRef(0)
  const { slides } = content
  const slide = slides[index]
  const move = (step: number) => setIndex(i => (i + step + slides.length) % slides.length)
  const wedding = slide.image === 'wedding'

  return (
    <section id="home" className={'hero hero-' + slide.image} aria-label={content.nav.home}
      onTouchStart={event => { touch.current = event.touches[0].clientX }}
      onTouchEnd={event => {
        const delta = touch.current - event.changedTouches[0].clientX
        if (Math.abs(delta) > 60) move(Math.sign(delta))
      }}
      onKeyDown={event => {
        if (event.key === 'ArrowLeft') move(-1)
        if (event.key === 'ArrowRight') move(1)
      }}>
      <picture key={slide.image}>
        {wedding && <source media="(max-width: 720px)" srcSet={imageUrl('wedding-mobile-800')} />}
        <img alt={slide.alt} fetchPriority="high"
          src={imageUrl(wedding ? 'wedding-1860' : slide.image + '-1200')}
          srcSet={wedding ? imageSet('wedding', [1280, 1860]) : undefined}
          sizes="100vw" />
      </picture>
      <div className="wrap hero-content">
        <div className="hero-copy">
          <div className="eyebrow"><span className="ornament" />{content.location}<b>✦</b>{content.since}</div>
          <div aria-live="polite" aria-atomic="true">
            <h1>{slide.title}<em>{slide.accent}</em></h1>
            <p>{slide.copy}</p>
          </div>
          <div className="actions">
            <a className="button gold" href="#gallery">{content.explore} <ArrowForwardRounded /></a>
            <a className="button glass" href={whatsappUrl(content.message)} target="_blank" rel="noopener noreferrer">
              <WhatsApp />{content.chat}
            </a>
          </div>
        </div>
        {slides.length > 1 && (
          <div className="hero-controls">
            <div className="slide-position">
              {String(index + 1).padStart(2, '0')}
              <div className="slide-track">
                {slides.map((item, i) => (
                  <button key={item.image} aria-label={item.title} aria-current={index === i}
                    onClick={() => setIndex(i)} />
                ))}
              </div>
              <span>{String(slides.length).padStart(2, '0')}</span>
            </div>
            <PhotoControls content={content} move={move} />
          </div>
        )}
      </div>
    </section>
  )
}
