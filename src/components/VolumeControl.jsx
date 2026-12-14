import { Volume1, Volume2, VolumeX } from 'lucide-react'
export default function VolumeControl({ volume, muted, onVolume, onMute }) {
  const Icon = muted || volume === 0 ? VolumeX : volume < .5 ? Volume1 : Volume2
  return <div className="hidden items-center gap-[7px] md:flex"><button className="grid place-items-center border-0 bg-transparent p-[5px] text-[#a6ada3] transition hover:scale-110 hover:text-[#f4f7ef] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#f04463]" onClick={onMute} aria-label={muted ? 'Увімкнути звук' : 'Вимкнути звук'}><Icon size={19}/></button><input aria-label="Гучність" type="range" min="0" max="1" step="0.01" value={muted ? 0 : volume} className="h-[3px] w-[75px] cursor-pointer appearance-none rounded-full bg-[#434942] accent-[#f04463]" onChange={e => onVolume(Number(e.target.value))}/></div>
}
