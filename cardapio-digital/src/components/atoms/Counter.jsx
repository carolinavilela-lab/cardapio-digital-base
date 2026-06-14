import { Minus, Plus } from 'lucide-react'

export function Counter({ value, onChange, min = 1, max = 99, size = 'md' }) {
  const sm = size === 'sm'
  return (
    <div className={`flex items-center gap-1 bg-neutral-100 rounded-xl p-1`}>
      <button
        onClick={() => onChange(Math.max(min, value - 1))}
        disabled={value <= min}
        className={`${sm ? 'w-7 h-7' : 'w-9 h-9'} flex items-center justify-center rounded-lg bg-white shadow-sm text-neutral-900 disabled:opacity-30 active:scale-90 transition-all`}
      >
        <Minus size={sm ? 12 : 14} strokeWidth={2.5} />
      </button>
      <span className={`${sm ? 'w-6 text-sm' : 'w-8 text-base'} text-center font-brand font-bold text-neutral-900`}>
        {value}
      </span>
      <button
        onClick={() => onChange(Math.min(max, value + 1))}
        disabled={value >= max}
        className={`${sm ? 'w-7 h-7' : 'w-9 h-9'} flex items-center justify-center rounded-lg bg-primary text-white shadow-sm disabled:opacity-30 active:scale-90 transition-all`}
      >
        <Plus size={sm ? 12 : 14} strokeWidth={2.5} />
      </button>
    </div>
  )
}
