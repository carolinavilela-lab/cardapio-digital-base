import { Plus } from 'lucide-react'
import { TagDiscount } from '../ui/Tags'

export function PopularProductCard({ product, onAdd }) {
  const isPromo = Boolean(product.oldPrice || product.discount)

  return (
    <div className="flex flex-col gap-2 w-[92px] shrink-0">
      <div className="relative w-[92px] h-[92px] rounded-lg border border-neutral-100 overflow-hidden bg-primary">
        <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
        <button
          onClick={onAdd}
          aria-label={`Adicionar ${product.name}`}
          className="absolute bottom-2 right-2 w-6 h-6 rounded-full bg-primary border-2 border-white flex items-center justify-center active:scale-90 transition-transform"
        >
          <Plus size={13} strokeWidth={3} className="text-white" />
        </button>
      </div>

      <div className="flex flex-col gap-1 w-[92px]">
        <p className="font-brand font-semibold text-[12px] leading-[13px] text-neutral-900 line-clamp-2">
          {product.name}
        </p>
        <div className="flex flex-col">
          <span
            className={`font-brand font-semibold text-[14px] leading-none ${isPromo ? 'text-primary' : 'text-neutral-900'}`}
          >
            R$ {product.price}
          </span>
          {isPromo && (
            <div className="flex items-center gap-1 mt-1">
              {product.oldPrice && (
                <span className="font-brand text-[12px] leading-none text-neutral-700 line-through">
                  R$ {product.oldPrice}
                </span>
              )}
              {product.discount && <TagDiscount value={product.discount} />}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
