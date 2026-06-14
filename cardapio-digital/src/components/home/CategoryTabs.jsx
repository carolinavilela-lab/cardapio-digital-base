import { Menu } from 'lucide-react'
import { tabs } from '../../data/menu'

export function CategoryTabs({ activeId, onSelect }) {
  return (
    <div className="bg-white">
      <div className="flex items-center gap-6 h-12 px-4 py-2 overflow-x-auto hide-scrollbar">
        <button className="shrink-0 text-neutral-900" aria-label="Menu">
          <Menu size={18} strokeWidth={2} />
        </button>

        {tabs.map((tab) => {
          const active = tab.id === activeId
          return (
            <button
              key={tab.id}
              onClick={() => onSelect(tab.id)}
              className="shrink-0 flex flex-col items-center gap-[2px] h-6 justify-center"
            >
              <span
                className={`font-brand font-bold text-[12px] leading-none whitespace-nowrap ${
                  active ? 'text-primary' : 'text-neutral-700'
                }`}
              >
                {tab.label}
              </span>
              <span
                className={`h-[2px] w-6 rounded-full ${active ? 'bg-primary' : 'bg-transparent'}`}
              />
            </button>
          )
        })}
      </div>
    </div>
  )
}
