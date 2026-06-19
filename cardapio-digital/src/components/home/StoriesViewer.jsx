import { useState, useEffect, useRef } from 'react'
import { X, ShoppingBag } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { destaques } from './DestaquesCarousel'
import { restaurant } from '../../data/menu'

export function StoriesViewer({ open, onClose, initialIdx = 0 }) {
  const navigate = useNavigate()
  const [idx, setIdx] = useState(initialIdx)
  const [slideDir, setSlideDir] = useState('right')
  const videoRef = useRef(null)

  useEffect(() => {
    if (open) { setIdx(initialIdx); setSlideDir('right') }
  }, [open, initialIdx])

  useEffect(() => {
    if (!open) return
    setTimeout(() => {
      videoRef.current?.play().catch(() => {})
    }, 50)
  }, [idx, open])

  useEffect(() => {
    if (!open) return
    const id = setTimeout(() => advance(), 5100)
    return () => clearTimeout(id)
  }, [idx, open])

  const advance = () => {
    setSlideDir('right')
    if (idx >= destaques.length - 1) onClose()
    else setIdx(i => i + 1)
  }

  const goPrev = () => {
    if (idx <= 0) return
    setSlideDir('left')
    setIdx(i => i - 1)
  }

  const handleComprar = () => {
    onClose()
    navigate(`/produto/${story.id}`, { state: { scrollToOptions: true } })
  }

  if (!open) return null
  const story = destaques[idx]

  return (
    <div className="fixed inset-0 z-[100] bg-black flex items-center justify-center animate-fade-in">
      <div className="relative w-full max-w-[440px] h-full overflow-hidden">

        {/* Progress bars — estáticas */}
        <div className="absolute top-0 inset-x-0 flex gap-[3px] px-3 pt-3 z-20">
          {destaques.map((_, i) => {
            const isActive = i === idx
            const isDone = i < idx
            return (
              <div key={i} className="flex-1 h-[2px] bg-white/30 rounded-full overflow-hidden">
                <div
                  key={isActive ? `sv-active-${idx}` : `sv-bar-${i}`}
                  className={`h-full bg-white rounded-full ${isDone ? 'w-full' : isActive ? 'animate-progress-fill' : 'w-0'}`}
                />
              </div>
            )
          })}
        </div>

        {/* Header — estático */}
        <div className="absolute top-7 inset-x-0 flex items-center justify-between px-4 z-20">
          <div className="flex items-center gap-2">
            <div className="w-9 h-9 rounded-full border-2 border-white overflow-hidden bg-primary shrink-0">
              <img src={restaurant.logo} alt="" className="w-full h-full object-cover object-bottom" />
            </div>
            <span className="text-white font-brand font-semibold text-[13px] leading-none drop-shadow-sm">
              {restaurant.name}
            </span>
            <span className="text-white/60 font-brand text-[11px] leading-none">agora</span>
          </div>
          <button onClick={onClose} className="text-white active:scale-90 transition-transform" aria-label="Fechar">
            <X size={22} />
          </button>
        </div>

        {/* Conteúdo animado: vídeo + info do produto */}
        <div
          key={idx}
          className={`absolute inset-0 ${slideDir === 'right' ? 'animate-slide-from-right' : 'animate-slide-from-left'}`}
        >
          {/* Vídeo */}
          <video
            ref={videoRef}
            src={story.video}
            poster={story.poster}
            className="absolute inset-0 w-full h-full object-cover"
            muted
            playsInline
            autoPlay
            onEnded={advance}
          />

          {/* Gradient inferior */}
          <div className="absolute inset-x-0 bottom-0 h-[55%] bg-gradient-to-t from-black/90 via-black/40 to-transparent" />

          {/* Infos do produto */}
          <div className="absolute inset-x-0 bottom-0 px-4 pb-8 z-20 flex flex-col gap-2">
            <p className="text-white font-brand font-bold text-[22px] leading-snug drop-shadow">
              {story.name}
            </p>

            {story.description && (
              <p className="text-white/80 font-brand text-[13px] leading-snug line-clamp-2">
                {story.description}
              </p>
            )}

            {/* Preço + badges */}
            <div className="flex items-center gap-2 flex-wrap mt-1">
              <p className="text-white font-brand font-bold text-[18px] leading-none">R$ {story.price}</p>
              {story.oldPrice && (
                <span className="text-white/60 font-brand text-[13px] line-through">R$ {story.oldPrice}</span>
              )}
              {story.discount && (
                <span className="bg-primary/90 text-white font-brand font-medium text-[11px] px-2 py-[3px] rounded">
                  {story.discount}% OFF
                </span>
              )}
              {story.cashback && (
                <span className="bg-cashback/90 text-white font-brand font-medium text-[11px] px-2 py-[3px] rounded">
                  {story.cashback}% cashback
                </span>
              )}
            </div>

            {/* Botão Comprar — padrão do app */}
            <button
              onClick={handleComprar}
              className="w-full p-4 rounded-lg font-brand font-extrabold text-[14px] bg-primary text-white active:scale-[0.99] transition-transform mt-3"
            >
              Comprar
            </button>
          </div>
        </div>

        {/* Zonas de toque — sobre tudo (abaixo do header/progress) */}
        <div className="absolute inset-x-0 top-16 bottom-0 flex z-10">
          <div className="w-1/3 h-full" onClick={goPrev} />
          <div className="w-2/3 h-full" onClick={advance} />
        </div>
      </div>
    </div>
  )
}
