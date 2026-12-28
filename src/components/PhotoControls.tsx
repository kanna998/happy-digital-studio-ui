import ArrowBackRounded from '@mui/icons-material/ArrowBackRounded'
import ArrowForwardRounded from '@mui/icons-material/ArrowForwardRounded'
import type { Content } from '../content'

type Props = {
  content: Content
  move: (step: number) => void
}

export default function PhotoControls({ content, move }: Props) {
  return (
    <div className="photo-controls">
      <button aria-label={content.previous} onClick={() => move(-1)}><ArrowBackRounded /></button>
      <button aria-label={content.next} onClick={() => move(1)}><ArrowForwardRounded /></button>
    </div>
  )
}
