import { useState, useRef, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { Plus, Check } from 'lucide-react'
import { sections, productDetails } from '../../data/menu'
import { destaqueIds } from '../../data/destaques'
import { useCart } from '../../context/CartContext'
import { parseBRL } from '../../utils/currency'
import { trackEvent, EVENTS } from '../../lib/amplitude'
import { TagDiscount } from '../ui/Tags'

const productsById = Object.fromEntries(sections.flatMap((s) => s.products).map((p) => [p.id, p]))

// Produto com opcionais obrigatórios precisa passar pela página de produto
const needsOptions = (id) => Boolean(productDetails[id]?.optionGroups?.some((g) => g.required))

function DestaqueCard({ product }) {
  const navigate = useNavigate()
  const { addItem } = useCart()
  const [added, setAdded] = useState(false)
  const timer = useRef(null)

  useEffect(() => () => clearTimeout(timer.current), [])

  const open = () => navigate(`/produto/${product.id}`)

  const handlePlus = (e) => {
    e.stopPropagation()
    if (needsOptions(product.id)) {
      navigate(`/produto/${product.id}`, { state: { scrollToOptions: true } })
      return
    }
    addItem({
      productId: product.id,
      name: product.name,
      image: product.image,
      unitPrice: parseBRL(product.price),
      oldUnitPrice: product.oldPrice ? parseBRL(product.oldPrice) : undefined,
      qty: 1,
    })
    trackEvent(EVENTS.ADD_PRODUCT_TO_CART, { source: 'destaques', product_id: product.id, product_name: product.name, quantity: 1 })
    setAdded(true)
    clearTimeout(timer.current)
    timer.current = setTimeout(() => setAdded(false), 1500)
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
          onClick={handlePlus}
          aria-label={needsOptions(product.id) ? `Escolher opções de ${product.name}` : `Adicionar ${product.name}`}
          className="absolute right-1 bottom-1 w-6 h-6 rounded-md bg-primary border border-white flex items-center justify-center text-white active:scale-90 transition-transform"
        >
          {added ? <Check size={14} strokeWidth={3} /> : <Plus size={16} strokeWidth={3} />}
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
