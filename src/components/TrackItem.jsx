import { Play } from 'lucide-react'
export default function TrackItem({ track, index, active, playing, onSelect }) {
  return <button className={`track-row ${active ? 'is-active' : ''}`} onClick={onSelect} aria-label={`Відтворити ${track.title} — ${track.artist}`} aria-current={active ? 'true' : undefined}>
    <span className="track-number">{active && playing ? <span className="equalizer"><i/><i/><i/></span> : <><span className="row-index">{String(index + 1).padStart(2,'0')}</span><Play className="row-play" size={15} fill="currentColor"/></>}</span>
    <span className="track-copy"><span className="track-title">{track.title}</span><span className="track-artist">{track.artist}</span></span>
  </button>
}
