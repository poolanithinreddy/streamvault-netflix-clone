import { ArrowLeft, Maximize, Pause, Play, Volume2, VolumeX } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import ReactPlayer from 'react-player/youtube'
import { useNavigate } from 'react-router-dom'

export default function VideoPlayer({ url, title, onProgress }) {
  const navigate = useNavigate()
  const playerRef = useRef(null)
  const shellRef = useRef(null)
  const [playing, setPlaying] = useState(true)
  const [muted, setMuted] = useState(false)
  const [played, setPlayed] = useState(0)
  const [showControls, setShowControls] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => setShowControls(false), 3000)
    return () => clearTimeout(timer)
  }, [showControls])

  function seek(event) {
    const value = Number(event.target.value)
    setPlayed(value)
    playerRef.current?.seekTo(value)
  }

  return (
    <div ref={shellRef} onMouseMove={() => setShowControls(true)} className="relative h-screen w-screen bg-black">
      <ReactPlayer ref={playerRef} url={url} playing={playing} muted={muted} width="100%" height="100%" controls={false} onProgress={(state) => { setPlayed(state.played); onProgress?.(state) }} config={{ youtube: { playerVars: { modestbranding: 1 } } }} />
      <div className={`absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/60 transition ${showControls ? 'opacity-100' : 'opacity-0'}`}>
        <button onClick={() => navigate(-1)} className="absolute left-5 top-5 rounded-full bg-black/60 p-3"><ArrowLeft /></button>
        <div className="absolute inset-x-0 bottom-0 p-5">
          <h1 className="mb-4 text-xl font-bold md:text-3xl">{title}</h1>
          <input aria-label="Seek" type="range" min="0" max="1" step="0.001" value={played} onChange={seek} className="w-full accent-vault-red" />
          <div className="mt-4 flex items-center gap-3">
            <button onClick={() => setPlaying((value) => !value)} className="rounded-full bg-white p-3 text-black">{playing ? <Pause /> : <Play className="fill-black" />}</button>
            <button onClick={() => setMuted((value) => !value)} className="rounded-full bg-white/10 p-3">{muted ? <VolumeX /> : <Volume2 />}</button>
            <button onClick={() => shellRef.current?.requestFullscreen?.()} className="ml-auto rounded-full bg-white/10 p-3"><Maximize /></button>
          </div>
        </div>
      </div>
    </div>
  )
}
