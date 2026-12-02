import { useNavigate } from 'react-router-dom'
import { Plus } from 'lucide-react'
import { sections } from '../../data/menu'
import { destaqueIds } from '../../data/destaques'
import { trackEvent, EVENTS } from '../../lib/amplitude'
import { TagDiscount } from '../ui/Tags'

const productsById = Object.fromEntries(sections.flatMap((s) => s.products).map((p) => [p.id, p]))


function DestaqueCard({ product }) {
  const navigate = useNavigate()

  // Card inteiro e botão "+" levam para a página do produto
  const open = (e) => {
    e?.stopPropagation()
    trackEvent(EVENTS.PRODUCT_SELECTION, { source: 'destaques', product_id: product.id, product_name: product.name })
    navigate(`/produto/${product.id}`)
  }

  return (
    <div
      role="button"
      tabIndex={0}
      onClick={open}
      onKeyDown={(e) => { if (e.key === 'Enter') open() }}
      className="shrink-0 w-[108px] flex flex-col gap-1 text-left snap-start cursor-pointer"
    >
      <div className="relative w-[108px] h-[108px] rounded-lg overflow-hidden bg-primary">
        {product.image && <img src={product.image} alt={product.name} className="w-full h-full object-cover" loading="lazy" />}
        <button
          onClick={open}
          aria-label={`Ver ${product.name}`}
          className="absolute right-1 bottom-1 w-6 h-6 rounded-md bg-primary border border-white flex items-center justify-center text-white active:scale-90 transition-transform"
        >
          <Plus size={16} strokeWidth={3} />
        </button>
      </div>

      <p className="mt-1 font-brand font-medium text-[12px] leading-none text-neutral-900 dark:text-white truncate">
        {product.name}
      </p>
      <div className="flex items-center gap-1">
        <span className="font-brand font-semibold text-[14px] leading-none text-neutral-900 dark:text-white whitespace-nowrap">
          R$ {product.price}
        </span>
        {product.discount && <TagDiscount value={product.discount} />}
      </div>
    </div>
  )
}

export function DestaquesGrid() {
  const products = destaqueIds.map((id) => productsById[id]).filter(Boolean)
  if (!products.length) return null

  return (
    <div className="bg-neutral-100 dark:bg-dark-bg">
      <div className="p-4">
        <p className="font-brand font-bold text-[14px] leading-none text-neutral-900 dark:text-white">Destaques</p>
      </div>
      <div className="bg-white dark:bg-dark-surface rounded-[24px] py-4">
        <div className="flex gap-2 px-4 overflow-x-auto hide-scrollbar snap-x snap-mandatory scroll-px-4">
          {products.map((p) => <DestaqueCard key={p.id} product={p} />)}
        </div>
      </div>
    </div>
  )
}
