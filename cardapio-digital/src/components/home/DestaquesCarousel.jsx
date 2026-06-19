import { useState, useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom'

const SLIDE_MS = 5000

const destaques = [
  {
    id: 'burguer-salada',
    name: 'Burguer Salada',
    price: '32,00',
    oldPrice: '39,00',
    discount: '25',
    cashback: '5',
    image: '/img/burguer-salada.png',
  },
  {
    id: 'cheeseburguer',
    name: 'Cheeseburguer',
    price: '32,00',
    oldPrice: '39,00',
    discount: '25',
    cashback: '5',
    image: '/img/cheeseburguer.png',
  },
  {
    id: 'burguer-bacon',
    name: 'Burguer Bacon',
    price: '32,00',
    cashback: '5',
    image: '/img/burguer-bacon.png',
  },
  {
    id: 'burguer-picles',
    name: 'Burguer Pícles',
    price: '22,95',
    oldPrice: '27,00',
    discount: '25',
    cashback: '5',
    image: '/img/burguer-picles.png',
  },
]

const CARD_W = 200
const GAP = 8

export function DestaquesCarousel() {
  const navigate = useNavigate()
  const [activeIdx, setActiveIdx] = useState(0)
  const scrollRef = useRef(null)

  // Auto-advance
  useEffect(() => {
    const id = setTimeout(() => {
      setActiveIdx(prev => (prev + 1) % destaques.length)
    }, SLIDE_MS)
    return () => clearTimeout(id)
  }, [activeIdx])

  // Scroll carousel to keep active card in view
  useEffect(() => {
    const el = scrollRef.current
    if (!el) return
    el.scrollTo({ left: activeIdx * (CARD_W + GAP), behavior: 'smooth' })
  }, [activeIdx])

  return (
    <div className="bg-neutral-100">
      <div className="px-4 pt-4 pb-0">
        <p className="font-brand font-bold text-[14px] leading-none text-neutral-900">Destaques</p>
      </div>

      <div
        ref={scrollRef}
        className="flex gap-2 pl-4 py-4 overflow-x-auto hide-scrollbar"
        style={{ scrollSnapType: 'x mandatory' }}
      >
        {destaques.map((item, i) => {
          const isActive = i === activeIdx
          const isDone = i < activeIdx

          return (
            <button
              key={item.id}
              onClick={() => navigate(`/produto/${item.id}`)}
              className="relative shrink-0 w-[200px] h-[300px] rounded-sm overflow-hidden"
              style={{ scrollSnapAlign: 'start' }}
            >
              {/* Cover image */}
              <img
                src={item.image}
                alt={item.name}
                className="absolute inset-0 w-full h-full object-cover"
              />

              {/* Progress bar track */}
              <div className="absolute top-[10px] left-[10px] right-[10px] h-[3px] rounded-full overflow-hidden bg-black/20">
                {/* Fill — key tied to activeIdx so CSS animation restarts on each new active slide */}
                <div
                  key={isActive ? `active-${activeIdx}` : `bar-${i}`}
                  className={`h-full rounded-full bg-white/80 ${
                    isDone ? 'w-full' : isActive ? 'animate-progress-fill' : 'w-0'
                  }`}
                />
              </div>

              {/* Bottom gradient overlay */}
              <div className="absolute inset-x-0 bottom-0 h-[55%] bg-gradient-to-t from-neutral-900 to-transparent" />

              {/* Product info */}
              <div className="absolute inset-x-0 bottom-0 p-2 flex flex-col items-start gap-[4px] text-white">
                <p className="font-brand font-semibold text-[12px] leading-[11px]">{item.name}</p>
                <p className="font-brand font-semibold text-[14px]">R$ {item.price}</p>
                <div className="flex items-center justify-start gap-1 flex-wrap">
                  {item.oldPrice && (
                    <span className="font-brand text-[12px] text-white/80 line-through">
                      R${item.oldPrice}
                    </span>
                  )}
                  {item.discount && (
                    <span className="bg-primary font-brand font-medium text-[11px] text-white px-[6px] py-[2px] rounded">
                      {item.discount} %
                    </span>
                  )}
                  {item.cashback && (
                    <span className="bg-cashback font-brand font-medium text-[11px] text-white px-[6px] py-[2px] rounded">
                      {item.cashback} % cashback
                    </span>
                  )}
                </div>
              </div>
            </button>
          )
        })}

        {/* Right padding spacer */}
        <div className="shrink-0 w-2" aria-hidden />
      </div>
    </div>
  )
}
