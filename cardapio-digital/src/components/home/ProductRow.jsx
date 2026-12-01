import { TagDiscount, TagCashback } from '../ui/Tags'

export function ProductRow({ product, onClick }) {
  const isPromo = Boolean(product.oldPrice || product.discount)
  const soldOut = Boolean(product.soldOut)
  const hasImage = Boolean(product.image)

  return (
    <button
      onClick={onClick}
      disabled={soldOut}
      aria-disabled={soldOut}
      className={`w-full flex gap-4 items-center px-4 text-left transition-colors ${
        soldOut ? 'cursor-default' : 'active:bg-neutral-100/60 dark:active:bg-white/5'
      } ${hasImage ? '' : 'min-h-[88px]'}`}
    >
      {/* Descrições */}
      <div className={`flex-1 min-w-0 flex flex-col gap-2 py-2 ${soldOut ? 'opacity-60' : ''}`}>
        <p className="font-brand font-semibold text-[14px] leading-none text-neutral-900 dark:text-white truncate">
          {product.name}
        </p>

        {product.description && (
          <p className="font-brand text-[12px] leading-none text-neutral-700 dark:text-dark-muted truncate">
            {product.description}
          </p>
        )}

        {isPromo ? (
          <div className="flex flex-col gap-2">
            <span className="font-brand font-semibold text-[14px] leading-none text-primary dark:text-primary-onDark">
              R$ {product.price}
            </span>
            <div className="flex items-center gap-1 flex-wrap">
              <span className="font-brand text-[12px] leading-none text-neutral-700 dark:text-dark-muted line-through">
                R$ {product.oldPrice}
              </span>
              {product.discount && <TagDiscount value={product.discount} />}
              {product.cashback && <TagCashback value={product.cashback} />}
            </div>
          </div>
        ) : (
          <div className="flex items-center gap-1 flex-wrap">
            <span className="font-brand font-semibold text-[14px] leading-none text-neutral-900 dark:text-white">
              R$ {product.price}
            </span>
            {product.cashback && <TagCashback value={product.cashback} />}
          </div>
        )}
      </div>

      {/* Imagem (opcional) */}
      {hasImage && (
        <div className="relative shrink-0 w-[120px] h-[120px] rounded-lg border border-neutral-100 dark:border-dark-line overflow-hidden bg-primary">
          <img
            src={product.image}
            alt={product.name}
            className={`w-full h-full object-cover ${soldOut ? 'grayscale' : ''}`}
          />
          {soldOut && (
            <span className="absolute inset-x-0 bottom-0 h-7 flex items-center justify-center bg-neutral-900/85 font-brand font-bold text-[12px] leading-none text-white">
              Esgotado
            </span>
          )}
        </div>
      )}

      {/* Sem imagem e esgotado: etiqueta no lugar da foto */}
      {!hasImage && soldOut && (
        <span className="shrink-0 px-2 py-1 rounded bg-neutral-900 font-brand font-bold text-[12px] leading-none text-white">
          Esgotado
        </span>
      )}
    </button>
  )
}
