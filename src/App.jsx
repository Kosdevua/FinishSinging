import { useEffect } from 'react'
import { tracks } from './data/tracks'
import { usePlayer } from './hooks/usePlayer'
import TrackList from './components/TrackList'
import Player from './components/Player'

export default function App() {
  const player = usePlayer()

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
      <header className="page-heading"><a className="brand" href="#playlist" aria-label="Доспівай знайомі пісні"><span>доспівай знайомі пісні</span></a></header>
      <section id="playlist" className="playlist-section" aria-label="Список треків">
        <TrackList tracks={tracks} currentIndex={player.currentIndex} isPlaying={player.isPlaying} onSelect={player.selectTrack}/>
      </section>
    </main>
    <Player player={player}/>
    {player.error && <div role="alert" className="toast">{player.error}<button onClick={() => player.play()}>Спробувати ще</button></div>}
  </div>
}
