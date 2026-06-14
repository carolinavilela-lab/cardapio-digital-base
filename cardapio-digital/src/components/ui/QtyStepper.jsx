import { Minus, Plus } from 'lucide-react'

export function QtyStepper({ value, onChange, min = 1 }) {
  return (
    <div className="flex items-center gap-4">
      <button
        onClick={() => onChange(value - 1)}
        disabled={value <= min}
        aria-label="Diminuir"
        className="w-6 h-6 rounded border border-neutral-300 flex items-center justify-center text-primary disabled:opacity-30 active:scale-90 transition-transform"
      >
        <Minus size={14} strokeWidth={2.5} />
      </button>
      <span className="w-4 text-center font-brand font-semibold text-[14px] leading-none text-neutral-900">
        {value}
      </span>
      <button
        onClick={() => onChange(value + 1)}
        aria-label="Aumentar"
        className="w-6 h-6 rounded border border-neutral-300 flex items-center justify-center text-primary active:scale-90 transition-transform"
      >
        <Plus size={14} strokeWidth={2.5} />
      </button>
    </div>
  )
}
