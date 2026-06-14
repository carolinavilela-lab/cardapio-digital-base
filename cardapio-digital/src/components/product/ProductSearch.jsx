import { Search, X } from 'lucide-react'

export function ProductSearch({ value, onChange }) {
  return (
    <div className="bg-neutral-100 px-4 py-3">
      <div className="flex items-center gap-2 h-14 px-4 rounded-2xl bg-white shadow-sm">
        <Search size={18} className="text-neutral-700 shrink-0" />
        <input
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="Pesquise pelo nome"
          className="flex-1 min-w-0 bg-transparent outline-none font-brand text-[14px] text-neutral-900 placeholder:text-neutral-700"
        />
        {value && (
          <button onClick={() => onChange('')} aria-label="Limpar" className="shrink-0 text-neutral-700 active:scale-90 transition-transform">
            <X size={18} />
          </button>
        )}
      </div>
    </div>
  )
}
