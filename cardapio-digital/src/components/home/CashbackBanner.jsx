import { useState, useEffect, useCallback } from 'react'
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

export function CashbackBanner({ onSlideChange }) {
  const [idx, setIdx] = useState(0)
  const count = cashbackSlides.length

  const next = useCallback(() => setIdx((i) => (i + 1) % count), [count])

  useEffect(() => {
    if (count <= 1) return
    const id = setInterval(next, 4500)
    return () => clearInterval(id)
  }, [next, count])

  // Reporta a cor do slide atual para integrar com o header
  useEffect(() => {
    onSlideChange?.(cashbackSlides[idx].bg)
  }, [idx, onSlideChange])

  return (
    <div
      className="relative overflow-hidden transition-colors duration-500"
      style={{ backgroundColor: cashbackSlides[idx].bg }}
    >
      {/* Trilho dos slides */}
      <div
        className="flex transition-transform duration-500 ease-out"
        style={{ transform: `translateX(-${idx * 100}%)` }}
      >
        {cashbackSlides.map((slide) => (
          <div
            key={slide.id}
            className="w-full shrink-0 flex items-center gap-4 p-4 pr-8"
            style={{ backgroundColor: slide.bg }}
          >
            <SlideIcon slide={slide} />
            <div className="flex-1 min-w-0 flex flex-col justify-center text-white">
              <p className="font-brand font-extrabold text-[18px] leading-none">{slide.value}</p>
              <p className="font-brand font-medium text-[12px] leading-none mt-2 truncate">{slide.caption}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Navegação (dots verticais) */}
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
