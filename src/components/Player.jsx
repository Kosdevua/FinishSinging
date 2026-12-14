import { ListMusic, Pause, Play, Repeat, Repeat1, SkipBack, SkipForward, Shuffle } from 'lucide-react'
import ProgressBar from './ProgressBar'
import VolumeControl from './VolumeControl'
export default function Player({ player, onShowQueue }) {
  const { currentTrack: track, isPlaying, play, pause, previous, next, shuffle, toggleShuffle, repeat, cycleRepeat, currentTime, duration, seek, volume, setVolume, muted, toggleMute } = player
  return <footer className="player"><div className="player-track"><div className="player-track-copy"><strong>{track.title}</strong><span>{track.artist}</span></div></div>
    <div className="player-center"><div className="controls"><button className={`icon-button secondary-control ${shuffle ? 'selected' : ''}`} aria-label="Перемішати" aria-pressed={shuffle} onClick={toggleShuffle}><Shuffle size={22}/></button><button className="icon-button" aria-label="Попередній трек" onClick={previous}><SkipBack size={32} fill="currentColor"/></button><button className="play-button" aria-label={isPlaying ? 'Пауза' : 'Відтворити'} onClick={isPlaying ? pause : play}>{isPlaying ? <Pause size={34} fill="currentColor"/> : <Play size={34} fill="currentColor"/>}</button><button className="icon-button" aria-label="Наступний трек" onClick={next}><SkipForward size={32} fill="currentColor"/></button><button className={`icon-button secondary-control ${repeat !== 'off' ? 'selected' : ''}`} aria-label={`Повтор: ${repeat === 'off' ? 'вимкнений' : repeat === 'all' ? 'плейлиста' : 'одного треку'}`} onClick={cycleRepeat}>{repeat === 'one' ? <Repeat1 size={22}/> : <Repeat size={22}/>}</button></div></div>
    <div className="player-extras"><VolumeControl volume={volume} muted={muted} onVolume={setVolume} onMute={toggleMute}/><button className="icon-button mobile-queue" aria-label="Показати плейлист" onClick={onShowQueue}><ListMusic size={19}/></button></div>
    <ProgressBar currentTime={currentTime} duration={duration} onSeek={seek}/>
  </footer>
}
