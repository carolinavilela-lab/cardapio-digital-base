import { useState, useEffect, useCallback } from 'react'
import { useNavigate } from 'react-router-dom'
import { Check } from 'lucide-react'
import { cashbackSlides } from '../../data/menu'

function SlideIcon({ slide }) {
  if (slide.icon === 'pix') {
    return (
      <div className="w-16 h-16 rounded-full bg-white flex items-center justify-center shrink-0">
        <img src={slide.image} alt="Pix" className="w-9 h-9" />
      </div>
    )
  }
  return (
    <img src={slide.image} alt="" className="w-16 h-16 object-contain shrink-0 pointer-events-none" />
  )
}

function SlideCta({ slide, activated, onActivate }) {
  const navigate = useNavigate()
  if (!slide.cta) return null

  if (slide.ctaType === 'activate') {
    return (
      <button
        onClick={() => onActivate(slide.id)}
        disabled={activated}
        className="shrink-0 inline-flex items-center gap-1 h-7 px-3 rounded-full bg-black/25 text-white font-brand font-bold text-[12px] leading-none active:scale-95 transition-transform disabled:active:scale-100"
      >
        {activated && <Check size={12} strokeWidth={3} />}
        {activated ? 'Ativado' : slide.cta}
      </button>
    )
  }

  return (
    <button
      onClick={() => navigate('/promos')}
      className="shrink-0 inline-flex items-center h-7 px-3 rounded-full bg-black/25 text-white font-brand font-bold text-[12px] leading-none active:scale-95 transition-transform"
    >
      {slide.cta}
    </button>
  )
}

export function CashbackBanner({ onSlideChange }) {
  const [idx, setIdx] = useState(0)
  const [activated, setActivated] = useState({})
  const activate = (id) => setActivated((prev) => ({ ...prev, [id]: true }))
  const count = cashbackSlides.length

  const next = useCallback(() => setIdx((i) => (i + 1) % count), [count])

  useEffect(() => {
    if (count <= 1) return
    const id = setInterval(next, 4500)
    return () => clearInterval(id)
  }, [next, count])

  useEffect(() => {
    onSlideChange?.(cashbackSlides[idx].bg)
  }, [idx, onSlideChange])

  return (
    <div
      className="relative overflow-hidden transition-colors duration-500"
      style={{ backgroundColor: cashbackSlides[idx].bg }}
    >
      <div
        className="flex transition-transform duration-500 ease-out"
        style={{ transform: `translateX(-${idx * 100}%)` }}
      >
        {cashbackSlides.map((slide) => (
          <div
            key={slide.id}
            className="w-full shrink-0 flex items-center gap-3 p-4 pr-8"
            style={{ backgroundColor: slide.bg }}
          >
            <SlideIcon slide={slide} />
            <div className="flex-1 min-w-0 flex flex-col justify-center text-white">
              {slide.eyebrow && (
                <p className="font-brand font-bold text-[10px] leading-none tracking-wide opacity-90">{slide.eyebrow}</p>
              )}
              <p className="font-brand font-extrabold text-[18px] leading-none mt-1.5 truncate">{slide.value}</p>
              <p className="font-brand font-medium text-[12px] leading-none mt-1.5 truncate">{slide.caption}</p>
            </div>
            <SlideCta slide={slide} activated={Boolean(activated[slide.id])} onActivate={activate} />
          </div>
        ))}
      </div>

      <div className="absolute top-1/2 -translate-y-1/2 right-4 flex flex-col gap-[3px]">
        {cashbackSlides.map((slide, i) => (
          <button
            key={slide.id}
            onClick={() => setIdx(i)}
            aria-label={`Ir para promoção ${i + 1}`}
            className={`w-1 h-1 rounded-full transition-colors ${i === idx ? 'bg-white' : 'bg-white/50'}`}
          />
        ))}
      </div>
    </div>
  )
}
