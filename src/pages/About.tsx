import type { Content } from '../content'
import { imageSet, imageUrl } from '../images'

export default function About({ content }: { content: Content }) {
  return (
    <section id="about" className="section wrap founder">
      <div className="portrait">
        <img loading="lazy" src={imageUrl('founder-640')}
          srcSet={imageSet('founder', [640, 1040])}
          sizes="(max-width: 800px) 90vw, 42vw"
          width="1040" height="712" alt={content.founder} />
      </div>
      <div>
        <div className="eyebrow">{content.about}</div>
        <h2>{content.founder}</h2>
        <p>{content.bio}</p>
        <p>{content.promise}</p>
      </div>
    </section>
  )
}
