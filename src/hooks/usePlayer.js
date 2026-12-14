import { useCallback, useEffect, useRef, useState } from 'react'
import { tracks } from '../data/tracks'

export function usePlayer() {
  const audioRef = useRef(null)
  const [currentIndex, setCurrentIndex] = useState(0)
  const [hasSelectedTrack, setHasSelectedTrack] = useState(false)
  const [isPlaying, setIsPlaying] = useState(false)
  const [currentTime, setCurrentTime] = useState(0)
  const [duration, setDuration] = useState(0)
  const [volume, setVolume] = useState(.72)
  const [muted, setMuted] = useState(false)
  const [shuffle, setShuffle] = useState(false)
  const [repeat, setRepeat] = useState('off')
  const [error, setError] = useState('')
  const currentTrack = tracks[currentIndex]

  const play = useCallback(async () => {
    try { setError(''); await audioRef.current?.play(); setIsPlaying(true) }
    catch { setIsPlaying(false); setError('Не вдалося відтворити трек. Перевірте аудіофайл і спробуйте ще раз.') }
  }, [])
  const pause = useCallback(() => { audioRef.current?.pause(); setIsPlaying(false) }, [])
  const selectTrack = useCallback((index, autoplay = true) => {
    const nextIndex = (index + tracks.length) % tracks.length
    setHasSelectedTrack(true)
    if (nextIndex === currentIndex && audioRef.current) audioRef.current.currentTime = 0
    setCurrentIndex(nextIndex); setCurrentTime(0); setError('')
    if (autoplay) setIsPlaying(true)
  }, [currentIndex])
  const next = useCallback(() => {
    const index = shuffle ? Math.floor(Math.random() * tracks.length) : (currentIndex + 1) % tracks.length
    selectTrack(index, true)
  }, [currentIndex, selectTrack, shuffle])
  const previous = useCallback(() => {
    if (audioRef.current?.currentTime > 3) { audioRef.current.currentTime = 0; return }
    selectTrack(currentIndex === 0 ? tracks.length - 1 : currentIndex - 1, true)
  }, [currentIndex, selectTrack])

  useEffect(() => {
    const audio = audioRef.current
    if (!audio) return
    audio.volume = volume; audio.muted = muted
  }, [volume, muted])
  useEffect(() => {
    const audio = audioRef.current
    if (!audio) return
    audio.load()
  }, [currentIndex])
  useEffect(() => {
    const audio = audioRef.current
    if (!audio) return
    if (!isPlaying) { audio.pause(); return }
    audio.play().catch(() => { setIsPlaying(false); setError('Не вдалося відтворити трек. Перевірте аудіофайл і спробуйте ще раз.') })
  }, [currentIndex, isPlaying])
  useEffect(() => {
    const audio = audioRef.current
    if (!audio) return
    const onTime = () => setCurrentTime(audio.currentTime || 0)
    const onDuration = () => setDuration(Number.isFinite(audio.duration) ? audio.duration : 0)
    const onError = () => { setIsPlaying(false); setError('Помилка завантаження аудіо. Спробуйте наступний трек.') }
    const onEnded = () => {
      if (repeat === 'one') { audio.currentTime = 0; audio.play().catch(() => setIsPlaying(false)) }
      else if (currentIndex < tracks.length - 1 || repeat === 'all' || shuffle) next()
      else setIsPlaying(false)
    }
    audio.addEventListener('timeupdate', onTime); audio.addEventListener('loadedmetadata', onDuration)
    audio.addEventListener('error', onError); audio.addEventListener('ended', onEnded)
    return () => { audio.removeEventListener('timeupdate', onTime); audio.removeEventListener('loadedmetadata', onDuration); audio.removeEventListener('error', onError); audio.removeEventListener('ended', onEnded) }
  }, [currentIndex, next, repeat, shuffle])

  return { audioRef, currentTrack, currentIndex, isPlaying, hasSelectedTrack, currentTime, duration, volume, muted, shuffle, repeat, error,
    play, pause, next, previous, selectTrack, seek: value => { if (audioRef.current) audioRef.current.currentTime = value },
    setVolume, toggleMute: () => setMuted(v => !v), toggleShuffle: () => setShuffle(v => !v),
    cycleRepeat: () => setRepeat(v => v === 'off' ? 'all' : v === 'all' ? 'one' : 'off') }
}
