import { Plus } from 'lucide-react'
import { TagDiscount } from '../ui/Tags'

// Mesmo visual dos cards de Destaques da home
export function PopularProductCard({ product, onAdd }) {
  return (
    <div className="shrink-0 w-[108px] flex flex-col gap-1">
      <div className="relative w-[108px] h-[108px] rounded-lg overflow-hidden bg-primary">
        {product.image && <img src={product.image} alt={product.name} className="w-full h-full object-cover" loading="lazy" />}
        <button
          onClick={onAdd}
          aria-label={`Adicionar ${product.name}`}
          className="absolute right-1 bottom-1 w-6 h-6 rounded-md bg-primary border border-white flex items-center justify-center text-white active:scale-90 transition-transform"
        >
          <Plus size={16} strokeWidth={3} />
        </button>
      </div>
      <p className="mt-1 font-brand font-medium text-[12px] leading-none text-neutral-900 truncate">{product.name}</p>
      <div className="flex items-center gap-1">
        <span className="font-brand font-semibold text-[14px] leading-none text-neutral-900 whitespace-nowrap">R$ {product.price}</span>
        {product.discount && <TagDiscount value={product.discount} />}
      </div>
    </div>
  )
}
