import { useState } from 'react'
import { ChevronDown, ChevronUp } from 'lucide-react'

export function Accordion({ title, children, className = '' }) {
  const [open, setOpen] = useState(false)
  return (
    <div className={`bg-white rounded-xl overflow-hidden ${className}`}>
      <button
        onClick={() => setOpen((v) => !v)}
        className="w-full flex items-center justify-between px-4 py-4"
      >
        <span className="font-brand font-semibold text-[14px] text-neutral-900">{title}</span>
        {open
          ? <ChevronUp size={20} className="text-neutral-700 shrink-0" />
          : <ChevronDown size={20} className="text-neutral-700 shrink-0" />}
      </button>
      {open && <div className="px-4 pb-4">{children}</div>}
    </div>
  )
}
