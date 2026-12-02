import { useState, useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom'

const SLIDE_MS = 5000

export const destaques = [
  {
    id: 'cheeseburguer',
    name: 'Cheeseburguer',
    description: 'Hambúrguer artesanal, queijo derretido, molho especial e pão macio.',
    price: '32,00',
    oldPrice: '39,00',
    discount: '25',
    cashback: '5',
    poster: '/img/cheeseburguer-poster.png',
    video: '/videos/cheeseburguer.mp4',
  },
  {
    id: 'burguer-salada',
    name: 'Burguer Salada',
    description: 'Hambúrguer suculento com alface, tomate e cebola frescos.',
    price: '32,00',
    oldPrice: '39,00',
    discount: '25',
    cashback: '5',
    poster: '/img/burguer-salada-poster.png',
    video: '/videos/burguer-salada.mp4',
  },
  {
    id: 'burguer-bacon',
    name: 'Burguer Bacon',
    description: 'Hambúrguer com bacon crocante e queijo derretido.',
    price: '32,00',
    cashback: '5',
    poster: '/img/burguer-bacon-poster.png',
    video: '/videos/burguer-bacon.mp4',
  },
  {
    id: 'batata-single',
    name: 'Batata Single',
    description: 'Porção individual de batatas fritas crocantes e douradas.',
    price: '11,80',
    cashback: '5',
    poster: '/img/batata-single-poster.png',
    video: '/videos/batata-single.mp4',
  },
  {
    id: 'coca-cola',
    name: 'Coca-Cola 350ml',
    description: 'Gelada e refrescante, perfeita para acompanhar seu pedido.',
    price: '5,00',
    cashback: '5',
    poster: '/img/coca-cola-poster.png',
    video: '/videos/coca-cola.mp4',
  },
]

const CARD_W = 200
const GAP = 8

export function DestaquesCarousel() {
  const navigate = useNavigate()
  const [activeIdx, setActiveIdx] = useState(0)
  const scrollRef = useRef(null)
  const videoRefs = useRef([])
  const isUserScrolling = useRef(false)
  const scrollTimeout = useRef(null)

  // Play active video, pause others
  useEffect(() => {
    videoRefs.current.forEach((v, i) => {
      if (!v) return
      if (i === activeIdx) {
        v.currentTime = 0
        v.play().catch(() => {})
      } else {
        v.pause()
      }
    })
  }, [activeIdx])

  // Auto-advance (pausa se usuário estiver rolando)
  useEffect(() => {
    if (isUserScrolling.current) return
    const id = setTimeout(() => {
      setActiveIdx(prev => (prev + 1) % destaques.length)
    }, SLIDE_MS)
    return () => clearTimeout(id)
  }, [activeIdx])

  // Scroll carousel to keep active card in view (só quando não é o usuário rolando)
  useEffect(() => {
    if (isUserScrolling.current) return
    const el = scrollRef.current
    if (!el) return
    el.scrollTo({ left: 16 + activeIdx * (CARD_W + GAP), behavior: 'smooth' })
  }, [activeIdx])

  // Detecta scroll manual do usuário e atualiza activeIdx
  const handleScroll = () => {
    isUserScrolling.current = true
    clearTimeout(scrollTimeout.current)
    scrollTimeout.current = setTimeout(() => {
      isUserScrolling.current = false
      const el = scrollRef.current
      if (!el) return
      const idx = Math.round((el.scrollLeft - 16) / (CARD_W + GAP))
      const clamped = Math.max(0, Math.min(idx, destaques.length - 1))
      setActiveIdx(clamped)
    }, 150)
  }

  return (
    <div className="bg-neutral-100 dark:bg-dark-bg">
      <div className="px-4 pt-4 pb-0">
        <p className="font-brand font-bold text-[14px] leading-none text-neutral-900 dark:text-white">Destaques</p>
      </div>

      <div
        ref={scrollRef}
        onScroll={handleScroll}
        className="flex gap-2 py-4 overflow-x-auto hide-scrollbar"
        style={{ scrollSnapType: 'x mandatory', scrollPaddingLeft: '16px' }}
      >
        <div className="shrink-0 w-4" aria-hidden />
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
              {/* Video */}
              <video
                ref={el => { videoRefs.current[i] = el }}
                src={item.video}
                poster={item.poster}
                className="absolute inset-0 w-full h-full object-cover"
                muted
                playsInline
                preload="metadata"
              />

              {/* Progress bar track */}
              <div className="absolute top-[10px] left-[10px] right-[10px] h-[3px] rounded-full overflow-hidden bg-black/20">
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
