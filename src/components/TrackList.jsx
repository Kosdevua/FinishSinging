import TrackItem from './TrackItem'
export default function TrackList({ tracks, currentIndex, isPlaying, onSelect }) {
  return <section className="playlist-section" aria-label="Плейлист">
    {tracks.length ? tracks.map(({ track, originalIndex }) => <TrackItem key={track.id} track={track} index={originalIndex} active={currentIndex === originalIndex} playing={isPlaying} onSelect={() => onSelect(originalIndex)}/>) : <p className="empty-state">За цим запитом треків не знайдено.</p>}
  </section>
}
