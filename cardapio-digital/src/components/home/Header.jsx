import { useState } from 'react'
import { Search, Share2, Moon, Sun } from 'lucide-react'
import { restaurant } from '../../data/menu'
import { StoriesViewer } from './StoriesViewer'

function Dot() {
  return <span className="w-1 h-1 rounded-full bg-neutral-700 dark:bg-dark-muted shrink-0" />
}

export function Header({ bg = '#73419A', isDark = false, onToggleTheme }) {
  const [storiesOpen, setStoriesOpen] = useState(false)

  return (
    <>
      <header className="transition-colors duration-500" style={{ backgroundColor: bg }}>
        {/* Cover */}
        <div className="h-[132px] bg-primary overflow-hidden">
          <img src={restaurant.cover} alt="" className="w-full h-full object-cover" />
        </div>

        {/* Card branco de informações */}
        <div className="relative -mt-6 bg-white dark:bg-dark-surface rounded-[24px]">
          {/* Linha de botões + logo */}
          <div className="relative h-12 flex items-center justify-end gap-4 px-4">
            <button className="text-neutral-900 dark:text-white active:scale-90 transition-transform" aria-label="Buscar">
              <Search size={18} strokeWidth={2} />
            </button>
            <button
              onClick={onToggleTheme}
              className="text-neutral-900 dark:text-white active:scale-90 transition-transform"
              aria-label={isDark ? 'Ativar modo claro' : 'Ativar modo escuro'}
            >
              {isDark ? <Sun size={18} strokeWidth={2} /> : <Moon size={18} strokeWidth={2} />}
            </button>
            <button className="text-neutral-900 dark:text-white active:scale-90 transition-transform" aria-label="Compartilhar">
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
                  background: 'conic-gradient(from 0deg, #D1102D 0%, #ff4500 30%, #ffaa00 50%, #ff4500 70%, #D1102D 100%)',
                }}
              />
              {/* Separador branco */}
              <div className="absolute inset-[3px] rounded-full bg-white dark:bg-dark-surface" />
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
            <h1 className="font-brand font-bold text-[18px] leading-none text-[#2b2b2b] dark:text-white">
              {restaurant.name}
            </h1>
          </div>

          {/* Infos */}
          <div className="flex items-center justify-center gap-2 px-4 pt-2 pb-4">
            <span className="font-brand text-[12px] text-neutral-700 dark:text-dark-muted whitespace-nowrap">{restaurant.status}</span>
            <Dot />
            <span className="font-brand text-[12px] text-neutral-700 dark:text-dark-muted whitespace-nowrap">{restaurant.minOrder}</span>
            <Dot />
            <span className="font-brand font-bold text-[12px] text-neutral-900 dark:text-white whitespace-nowrap">Mais informações</span>
          </div>
        </div>
      </header>

      <StoriesViewer open={storiesOpen} onClose={() => setStoriesOpen(false)} />
    </>
  )
}
