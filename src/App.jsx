import { useEffect, useMemo, useState } from 'react'
import { AudioLines } from 'lucide-react'
import { tracks } from './data/tracks'
import { usePlayer } from './hooks/usePlayer'
import SearchBar from './components/SearchBar'
import TrackList from './components/TrackList'
import Player from './components/Player'

export default function App() {
  const player = usePlayer()
  const [query, setQuery] = useState('')
  const visibleTracks = useMemo(() => tracks
    .map((track, originalIndex) => ({ track, originalIndex }))
    .filter(({ track }) => `${track.title} ${track.artist}`.toLocaleLowerCase('uk').includes(query.toLocaleLowerCase('uk').trim())), [query])

  useEffect(() => {
    const onKey = e => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement || e.target?.isContentEditable) return
      if (e.code === 'Space') { e.preventDefault(); player.isPlaying ? player.pause() : player.play() }
      else if (e.key === 'ArrowRight') { e.preventDefault(); player.seek(Math.min(player.duration, player.currentTime + 5)) }
      else if (e.key === 'ArrowLeft') { e.preventDefault(); player.seek(Math.max(0, player.currentTime - 5)) }
      else if (e.key === 'ArrowUp') { e.preventDefault(); player.setVolume(v => Math.min(1, v + .05)) }
      else if (e.key === 'ArrowDown') { e.preventDefault(); player.setVolume(v => Math.max(0, v - .05)) }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [player])

  return <div className="app-shell">
    <audio ref={player.audioRef} src={player.currentTrack.src} preload="metadata" aria-label="Аудіоплеєр"/>
    <main className="playlist-page">
      <header className="page-heading"><a className="brand" href="#playlist" aria-label="Доспівай знайомі пісні"><AudioLines size={21}/><span>доспівай знайомі пісні</span></a></header>
      <section id="playlist" className="playlist-section" aria-label="Список треків">
        <div className="playlist-top"><h1>Список треків</h1><SearchBar value={query} onChange={setQuery}/></div>
        <TrackList tracks={visibleTracks} currentIndex={player.currentIndex} isPlaying={player.isPlaying} onSelect={player.selectTrack}/>
      </section>
    </main>
    <Player player={player}/>
    {player.error && <div role="alert" className="toast">{player.error}<button onClick={() => player.play()}>Спробувати ще</button></div>}
  </div>
}
