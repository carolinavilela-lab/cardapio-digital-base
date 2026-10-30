import { useState } from 'react'
import { Search, Share2 } from 'lucide-react'
import { restaurant } from '../../data/menu'
import { StoriesViewer } from './StoriesViewer'
import { color } from '../../theme/brands'

function Dot() {
  return <span className="w-1 h-1 rounded-full bg-neutral-700 shrink-0" />
}

export function Header({ bg = color('cashback') }) {
  const [storiesOpen, setStoriesOpen] = useState(false)

  return (
    <>
      <header className="transition-colors duration-500" style={{ backgroundColor: bg }}>
        {/* Cover */}
        <div className="h-[132px] bg-primary overflow-hidden">
          <img src={restaurant.cover} alt="" className="w-full h-full object-cover" />
        </div>

        {/* Card branco de informações */}
        <div className="relative -mt-6 bg-white rounded-[24px]">
          {/* Linha de botões + logo */}
          <div className="relative h-12 flex items-center justify-end gap-4 px-4">
            <button className="text-neutral-900 active:scale-90 transition-transform" aria-label="Buscar">
              <Search size={18} strokeWidth={2} />
            </button>
            <button className="text-neutral-900 active:scale-90 transition-transform" aria-label="Compartilhar">
              <Share2 size={18} strokeWidth={2} />
            </button>

            {/* Logo com ring animado — clica para abrir stories */}
            <button
              onClick={() => setStoriesOpen(true)}
              aria-label="Ver destaques em vídeo"
              className="absolute left-1/2 -translate-x-1/2 bottom-0 w-[88px] h-[88px] flex items-center justify-center active:scale-95 transition-transform"
            >
              {/* Anel girando com gradiente vermelho */}
              <div
                className="absolute inset-0 rounded-full animate-ring-spin"
                style={{
                  background: `conic-gradient(from 0deg, ${color('primary')} 0%, ${color('stories-ring-mid')} 30%, ${color('stories-ring-end')} 50%, ${color('stories-ring-mid')} 70%, ${color('primary')} 100%)`,
                }}
              />
              {/* Separador branco */}
              <div className="absolute inset-[3px] rounded-full bg-white" />
              {/* Logo */}
              <div className="absolute inset-[5px] rounded-full bg-primary overflow-hidden">
                <img
                  src={restaurant.logo}
                  alt={restaurant.name}
                  className="w-full h-full object-cover object-bottom"
                />
              </div>
            </button>
          </div>

          {/* Nome */}
          <div className="px-4 pt-2 text-center">
            <h1 className="font-brand font-bold text-[18px] leading-none text-neutral-900">
              {restaurant.name}
            </h1>
          </div>

          {/* Infos */}
          <div className="flex items-center justify-center gap-2 px-4 pt-2 pb-4">
            <span className="font-brand text-[12px] text-neutral-700 whitespace-nowrap">{restaurant.status}</span>
            <Dot />
            <span className="font-brand text-[12px] text-neutral-700 whitespace-nowrap">{restaurant.minOrder}</span>
            <Dot />
            <span className="font-brand font-bold text-[12px] text-neutral-900 whitespace-nowrap">Mais informações</span>
          </div>
        </div>
      </header>

      <StoriesViewer open={storiesOpen} onClose={() => setStoriesOpen(false)} />
    </>
  )
}
