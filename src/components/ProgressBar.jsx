const formatTime = (value = 0) => !Number.isFinite(value) ? '0:00' : `${Math.floor(value / 60)}:${String(Math.floor(value % 60)).padStart(2, '0')}`
export default function ProgressBar({ currentTime, duration, onSeek }) {
  const max = duration || 0, progress = max ? currentTime / max * 100 : 0
  return <div className="progress-wrap"><span className="time-label">{formatTime(currentTime)}</span><input aria-label="Позиція відтворення" type="range" min="0" max={max} step="0.1" value={Math.min(currentTime,max)} style={{'--progress':`${progress}%`}} onChange={e => onSeek(Number(e.target.value))}/><span className="time-label">{formatTime(duration)}</span></div>
}
