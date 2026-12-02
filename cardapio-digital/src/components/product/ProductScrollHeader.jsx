import { ChevronLeft, Share2 } from 'lucide-react'
import { TagDiscount, TagCashback } from '../ui/Tags'

export function ProductScrollHeader({ product, show, onBack, onShare }) {
  return (
    <div
      className={`fixed top-0 left-1/2 -translate-x-1/2 w-full max-w-[440px] z-40 bg-white border-b border-neutral-100 transition-all duration-300 ${
        show ? 'translate-y-0 opacity-100' : '-translate-y-full opacity-0 pointer-events-none'
      }`}
    >
      <div className="flex items-center gap-3 h-12 px-4">
        <button onClick={onBack} aria-label="Voltar" className="shrink-0 text-neutral-900 active:scale-90 transition-transform">
          <ChevronLeft size={22} />
        </button>
        <h2 className="flex-1 min-w-0 font-brand font-semibold text-[16px] leading-none text-neutral-900 truncate">
          {product.name}
        </h2>
        <div className="flex items-center gap-1 shrink-0">
          {product.discount && <TagDiscount value={product.discount} />}
          {product.cashback && <TagCashback value={product.cashback} />}
        </div>
        <button onClick={onShare} aria-label="Compartilhar" className="shrink-0 text-neutral-900 active:scale-90 transition-transform">
          <Share2 size={18} strokeWidth={2} />
        </button>
      </div>
    </div>
  )
}
