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

  return <div className="min-h-screen bg-[#0b0d0b] bg-[radial-gradient(ellipse_at_50%_0%,#35131f_0%,transparent_58%)] bg-fixed px-6 pb-[145px] font-[Helvetica,Arial,sans-serif] text-[#f1f2ed]">
    <audio ref={player.audioRef} src={player.currentTrack.src} preload="metadata" aria-label="Аудіоплеєр"/>
    <main className="mx-auto max-w-[1040px]">
      <header className="flex h-[76px] items-center border-b border-white/[0.07]"><a className="text-[32px] font-bold tracking-[-0.8px] text-[#f0f2ed] no-underline" href="#playlist" aria-label="Доспівай знайомі пісні"><span>доспівай знайомі пісні</span></a></header>
      <section id="playlist" className="pt-6" aria-label="Список треків">
        <TrackList tracks={tracks} currentIndex={player.currentIndex} isPlaying={player.isPlaying} onSelect={player.selectTrack}/>
      </section>
    </main>
    {player.hasSelectedTrack && <Player player={player}/>}
    {player.error && <div role="alert" className="fixed bottom-[108px] right-5 z-[60] flex max-w-[min(460px,calc(100vw-32px))] items-center gap-2.5 rounded-lg border border-[#394035] bg-[#191d18] px-3.5 py-3 text-[11px] text-[#d9ded4] shadow-[0_10px_35px_#0008] max-[760px]:bottom-[116px]">{player.error}<button className="shrink-0 border-0 bg-transparent text-[10px] text-[#f04463]" onClick={() => player.play()}>Спробувати ще</button></div>}
  </div>
}
