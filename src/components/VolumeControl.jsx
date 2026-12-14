import { Volume1, Volume2, VolumeX } from 'lucide-react'
export default function VolumeControl({ volume, muted, onVolume, onMute }) {
  const Icon = muted || volume === 0 ? VolumeX : volume < .5 ? Volume1 : Volume2
  return <div className="volume-control"><button className="icon-button" onClick={onMute} aria-label={muted ? 'Увімкнути звук' : 'Вимкнути звук'}><Icon size={19}/></button><input aria-label="Гучність" type="range" min="0" max="1" step="0.01" value={muted ? 0 : volume} style={{'--progress':`${(muted ? 0 : volume)*100}%`}} onChange={e => onVolume(Number(e.target.value))}/></div>
}
