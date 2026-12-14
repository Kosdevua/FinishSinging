import TrackItem from './TrackItem'
export default function TrackList({ tracks, currentIndex, isPlaying, onSelect }) {
  return <section className="playlist-section" aria-label="Плейлист">
    {tracks.map((track, index) => <TrackItem key={track.id} track={track} index={index} active={currentIndex === index} playing={isPlaying} onSelect={() => onSelect(index)}/>)}
  </section>
}
