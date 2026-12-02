import { Search, Share2, Moon, Sun } from 'lucide-react'
import { restaurant } from '../../data/menu'
import { CategoryTabs } from './CategoryTabs'

export function StickyHeader({ activeTab, onSelectTab, showStore, isDark = false, onToggleTheme }) {
  return (
    <div className="sticky top-0 z-20 bg-white dark:bg-dark-surface shadow-sm">
      {/* Header compacto da loja — aparece ao rolar */}
      <div
        className={`overflow-hidden transition-all duration-300 ${
          showStore ? 'max-h-16 opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <div className="flex items-center gap-3 px-4 py-2 border-b border-neutral-100 dark:border-dark-line">
          <div className="w-9 h-9 rounded-full border border-neutral-100 dark:border-dark-line bg-primary overflow-hidden shrink-0">
            <img
              src={restaurant.logo}
              alt={restaurant.name}
              className="w-full h-full object-cover object-bottom"
            />
          </div>
          <h2 className="flex-1 min-w-0 font-brand font-bold text-[18px] leading-none text-[#2b2b2b] dark:text-white truncate">
            {restaurant.name}
          </h2>
          <div className="flex items-center gap-4 shrink-0">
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
          </div>
        </div>
      </div>

      {/* Tabs de categoria — sempre visíveis */}
      <CategoryTabs activeId={activeTab} onSelect={onSelectTab} />
    </div>
  )
}
