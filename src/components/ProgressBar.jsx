const formatTime = (value = 0) => !Number.isFinite(value) ? '0:00' : `${Math.floor(value / 60)}:${String(Math.floor(value % 60)).padStart(2, '0')}`
export default function ProgressBar({ currentTime, duration, onSeek }) {
  const max = duration || 0
  return <div className="absolute inset-x-3 top-3 flex items-center gap-3 md:inset-x-[34px] md:gap-[14px]"><span className="min-w-[30px] text-xs text-[#899088] md:min-w-7 md:text-sm">{formatTime(currentTime)}</span><input aria-label="Позиція відтворення" type="range" min="0" max={max} step="0.1" value={Math.min(currentTime,max)} className="h-[3px] w-full cursor-pointer appearance-none rounded-full bg-[#434942] accent-[#f04463]" onChange={e => onSeek(Number(e.target.value))}/><span className="min-w-[30px] text-right text-xs text-[#899088] md:min-w-7 md:text-sm">{formatTime(duration)}</span></div>
}
