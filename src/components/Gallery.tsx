import { useRef, useState } from 'react'
import CloseRounded from '@mui/icons-material/CloseRounded'
import OpenInFullRounded from '@mui/icons-material/OpenInFullRounded'
import type { Content } from '../content'
import PhotoControls from './PhotoControls'
import { imageUrl } from '../images'

export default function Gallery({ content }: { content: Content }) {
  const { photos } = content
  const filters = [content.all, ...new Set(photos.map(photo => photo.category))]
  const [filter, setFilter] = useState(0)
  const [index, setIndex] = useState<number | null>(null)
  const dialog = useRef<HTMLDialogElement>(null)
  const visible = filter ? photos.filter(photo => photo.category === filters[filter]) : photos
  const selected = index === null ? null : visible[index]

  function move(step: number) {
    setIndex(i => i === null ? null : (i + step + visible.length) % visible.length)
  }

  if (!photos.length) return null
  return (
    <section id="gallery" className="section gallery">
      <div className="wrap">
        <h2 className="section-title">{content.gallery}</h2>
        {filters.length > 2 && (
          <div className="filters">
            {filters.map((label, i) => (
              <button key={label} aria-pressed={filter === i} onClick={() => setFilter(i)}>{label}</button>
            ))}
          </div>
        )}
        <div className="photos">
          {visible.map((photo, i) => (
            <button key={photo.image} onClick={() => {
              setIndex(i)
              dialog.current?.showModal()
            }}>
              <img loading="lazy" src={imageUrl(photo.image + '-640')} alt={photo.alt} />
              <OpenInFullRounded />
            </button>
          ))}
        </div>
      </div>
      <dialog ref={dialog} aria-label={content.gallery} onClose={() => setIndex(null)}
        onClick={event => { if (event.target === event.currentTarget) dialog.current?.close() }}
        onKeyDown={event => {
          if (event.key === 'ArrowRight') move(1)
          if (event.key === 'ArrowLeft') move(-1)
        }}>
        <button className="close" aria-label={content.close} onClick={() => dialog.current?.close()}><CloseRounded /></button>
        {selected && (
          <figure aria-live="polite">
            <img src={imageUrl(selected.image + '-' + selected.width)} alt={selected.alt} />
            <figcaption>{selected.alt}</figcaption>
          </figure>
        )}
        {visible.length > 1 && <PhotoControls content={content} move={move} />}
      </dialog>
    </section>
  )
}
