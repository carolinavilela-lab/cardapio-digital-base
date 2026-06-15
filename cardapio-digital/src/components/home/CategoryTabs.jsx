import { useState, useRef, useEffect } from 'react'
import { Menu, X } from 'lucide-react'
import { tabs } from '../../data/menu'

function BottomSheet({ open, onClose, activeId, onSelect }) {
  useEffect(() => {
    if (open) document.body.style.overflow = 'hidden'
    else document.body.style.overflow = ''
    return () => { document.body.style.overflow = '' }
  }, [open])

  if (!open) return null

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center">
      <div className="absolute inset-0 bg-black/40" onClick={onClose} />
      <div className="relative w-full max-w-[440px] bg-white rounded-t-[24px] pb-8 animate-slide-up">
        <div className="flex items-center justify-between px-5 pt-5 pb-3">
          <p className="font-brand font-bold text-[16px] text-neutral-900">Categorias</p>
          <button onClick={onClose} className="text-neutral-700 active:scale-90 transition-transform">
            <X size={20} />
          </button>
        </div>
        <div className="flex flex-col">
          {tabs.map((tab) => {
            const active = tab.id === activeId
            return (
              <button
                key={tab.id}
                onClick={() => { onSelect(tab.id); onClose() }}
                className={`w-full text-left px-5 py-3 font-brand font-semibold text-[14px] transition-colors active:bg-neutral-100 ${
                  active ? 'text-primary bg-primary/5' : 'text-neutral-900'
                }`}
              >
                {tab.label}
              </button>
            )
          })}
        </div>
      </div>
    </div>
  )
}

export function CategoryTabs({ activeId, onSelect }) {
  const [sheetOpen, setSheetOpen] = useState(false)
  const scrollRef = useRef(null)
  const activeRef = useRef(null)

  useEffect(() => {
    if (activeRef.current && scrollRef.current) {
      const container = scrollRef.current
      const el = activeRef.current
      const left = el.offsetLeft - container.offsetWidth / 2 + el.offsetWidth / 2
      container.scrollTo({ left: Math.max(0, left), behavior: 'smooth' })
    }
  }, [activeId])

  return (
    <div className="bg-white">
      <div className="flex items-center h-12">
        <button
          onClick={() => setSheetOpen(true)}
          className="shrink-0 flex items-center justify-center w-12 h-12 text-neutral-900 border-r border-neutral-100"
          aria-label="Menu de categorias"
        >
          <Menu size={18} strokeWidth={2} />
        </button>

        <div
          ref={scrollRef}
          className="flex-1 flex items-center gap-6 h-12 px-4 py-2 overflow-x-auto hide-scrollbar"
        >
          {tabs.map((tab) => {
            const active = tab.id === activeId
            return (
              <button
                key={tab.id}
                ref={active ? activeRef : null}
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

      <BottomSheet
        open={sheetOpen}
        onClose={() => setSheetOpen(false)}
        activeId={activeId}
        onSelect={onSelect}
      />
    </div>
  )
}
