import { TagDiscount, TagCashback } from '../ui/Tags'

export function ProductRow({ product, onClick }) {
  const isPromo = Boolean(product.oldPrice || product.discount)

  return (
    <button
      onClick={onClick}
      className="w-full flex gap-4 items-center px-4 text-left active:bg-neutral-100/60 transition-colors"
    >
      {/* Descrições */}
      <div className="flex-1 min-w-0 flex flex-col gap-2 py-2">
        <p className="font-brand font-semibold text-[14px] leading-none text-neutral-900 truncate">
          {product.name}
        </p>

        {product.description && (
          <p className="font-brand text-[12px] leading-none text-neutral-700 truncate">
            {product.description}
          </p>
        )}

        {isPromo ? (
          <div className="flex flex-col gap-2">
            <span className="font-brand font-semibold text-[14px] leading-none text-primary">
              R$ {product.price}
            </span>
            <div className="flex items-center gap-1 flex-wrap">
              <span className="font-brand text-[12px] leading-none text-neutral-700 line-through">
                R$ {product.oldPrice}
              </span>
              {product.discount && <TagDiscount value={product.discount} />}
              {product.cashback && <TagCashback value={product.cashback} />}
            </div>
          </div>
        ) : (
          <div className="flex items-center gap-1 flex-wrap">
            <span className="font-brand font-semibold text-[14px] leading-none text-neutral-900">
              R$ {product.price}
            </span>
            {product.cashback && <TagCashback value={product.cashback} />}
          </div>
        )}
      </div>

      {/* Imagem */}
      <div className="shrink-0 w-[120px] h-[120px] rounded-lg border border-neutral-100 overflow-hidden bg-primary">
        <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
      </div>
    </button>
  )
}
