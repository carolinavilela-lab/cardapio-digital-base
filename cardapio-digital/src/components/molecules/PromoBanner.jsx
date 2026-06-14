import { useState, useEffect, useCallback } from 'react'
import { Tag, Sparkles, ChevronLeft, ChevronRight } from 'lucide-react'
import { mockPromos } from '../../data/mockData'

function PromoSlide({ promo }) {
  const isCoupon = promo.type === 'coupon'

  return (
    <div
      className="relative w-full h-full rounded-xl overflow-hidden flex items-center gap-4 px-5 py-4"
      style={{ background: isCoupon ? '#D1102D' : '#73419A' }}
    >
      {/* Círculos decorativos */}
      <div className="absolute -right-6 -top-6 w-28 h-28 rounded-full opacity-20 bg-white" />
      <div className="absolute -right-2 -bottom-4 w-16 h-16 rounded-full opacity-10 bg-white" />

      {/* Ícone */}
      <div className="relative flex-shrink-0 w-12 h-12 rounded-xl bg-white/20 flex items-center justify-center">
        {isCoupon
          ? <Tag size={22} className="text-white" strokeWidth={2} />
          : <Sparkles size={22} className="text-white" strokeWidth={2} />
        }
      </div>

      {/* Texto */}
      <div className="relative flex-1 min-w-0">
        <p className="font-brand font-extrabold text-white text-base leading-tight">
          {promo.title}
        </p>
        <p className="font-brand font-medium text-white/80 text-xs mt-0.5">
          {promo.description}
        </p>
        {isCoupon && (
          <div className="mt-2 inline-flex items-center bg-white/20 px-2.5 py-0.5 rounded-full">
            <span className="font-brand font-bold text-white text-xs tracking-widest">
              {promo.code}
            </span>
          </div>
        )}
      </div>
    </div>
  )
}

export function PromoBanner() {
  const [current, setCurrent] = useState(0)

  const next = useCallback(() => setCurrent((c) => (c + 1) % mockPromos.length), [])
  const prev = () => setCurrent((c) => (c - 1 + mockPromos.length) % mockPromos.length)

  useEffect(() => {
    if (mockPromos.length <= 1) return
    const id = setInterval(next, 4000)
    return () => clearInterval(id)
  }, [next])

  if (!mockPromos.length) return null

  return (
    <div className="relative mx-4">
      {/* Altura fixa do container */}
      <div className="relative h-[88px] overflow-hidden rounded-xl">
        {mockPromos.map((promo, i) => (
          <div
            key={promo.id}
            className="absolute inset-0 transition-all duration-500"
            style={{
              transform: `translateX(${(i - current) * 100}%)`,
            }}
          >
            <PromoSlide promo={promo} />
          </div>
        ))}
      </div>

      {/* Dots */}
      {mockPromos.length > 1 && (
        <div className="flex items-center justify-center gap-1.5 mt-2">
          {mockPromos.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrent(i)}
              className={`rounded-full transition-all duration-300 ${
                i === current ? 'w-4 h-1.5 bg-primary' : 'w-1.5 h-1.5 bg-neutral-300'
              }`}
            />
          ))}
        </div>
      )}
    </div>
  )
}
