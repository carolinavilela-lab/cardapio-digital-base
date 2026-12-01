import { useState, useEffect, useRef } from 'react'
import { Check } from 'lucide-react'
import { sections } from '../../data/menu'
import { reorders } from '../../data/reorders'
import { useCart } from '../../context/CartContext'
import { parseBRL } from '../../utils/currency'
import { trackEvent, EVENTS } from '../../lib/amplitude'

const productsById = Object.fromEntries(sections.flatMap((s) => s.products).map((p) => [p.id, p]))

const MAX_LISTED = 3

// Resolve os itens do pedido para produtos do cardápio (ignora os que saíram do cardápio)
function resolveItems(order) {
  return order.items
    .map((it) => ({ ...it, product: productsById[it.productId] }))
    .filter((it) => it.product)
}

function Tile({ product, className = '' }) {
  return (
    <div className={`rounded-lg overflow-hidden bg-primary ${className}`}>
      {product.image && (
        <img src={product.image} alt="" className="w-full h-full object-cover" loading="lazy" />
      )}
    </div>
  )
}

// Colagem 108x108: 1 = inteira · 2 = duas colunas · 3 = coluna + duas · 4+ = grade 2x2
function Collage({ items }) {
  const p = items.map((it) => it.product)
  const base = 'shrink-0 w-[108px] h-[108px]'

  if (p.length === 1) return <Tile product={p[0]} className={base} />

  if (p.length === 2) {
    return (
      <div className={`${base} grid grid-cols-2 gap-1`}>
        <Tile product={p[0]} />
        <Tile product={p[1]} />
      </div>
    )
  }

  if (p.length === 3) {
    return (
      <div className={`${base} grid grid-cols-2 grid-rows-2 gap-1`}>
        <Tile product={p[0]} className="row-span-2" />
        <Tile product={p[1]} />
        <Tile product={p[2]} />
      </div>
    )
  }

  return (
    <div className={`${base} grid grid-cols-2 grid-rows-2 gap-1`}>
      {p.slice(0, 4).map((prod, i) => <Tile key={i} product={prod} />)}
    </div>
  )
}

function QtyBadge({ qty }) {
  return (
    <span className="shrink-0 w-4 h-4 rounded-full bg-neutral-300 dark:bg-dark-line flex items-center justify-center font-brand font-semibold text-[10px] leading-none text-neutral-900 dark:text-white">
      {qty}
    </span>
  )
}

function ReorderCard({ order }) {
  const { addItem } = useCart()
  const [added, setAdded] = useState(false)
  const timer = useRef(null)
  const items = resolveItems(order)

  useEffect(() => () => clearTimeout(timer.current), [])

  if (!items.length) return null

  const listed = items.slice(0, MAX_LISTED)
  const rest = items.length - listed.length

  const handleAdd = () => {
    items.forEach(({ product, qty }) => {
      addItem({
        productId: product.id,
        name: product.name,
        image: product.image,
        unitPrice: parseBRL(product.price),
        oldUnitPrice: product.oldPrice ? parseBRL(product.oldPrice) : undefined,
        qty,
      })
    })
    trackEvent(EVENTS.ADD_PRODUCT_TO_CART, {
      source: 'peca_de_novo',
      order_id: order.id,
      quantity: items.reduce((sum, it) => sum + it.qty, 0),
    })
    setAdded(true)
    clearTimeout(timer.current)
    timer.current = setTimeout(() => setAdded(false), 2000)
  }

  return (
    <div className="shrink-0 w-[260px] flex gap-2 snap-start">
      <Collage items={items} />

      <div className="flex-1 min-w-0 h-[108px] flex flex-col">
        <ul className="flex flex-col gap-2">
          {listed.map(({ product, qty }) => (
            <li key={product.id} className="flex items-center gap-1.5 min-w-0">
              <QtyBadge qty={qty} />
              <span className="font-brand font-medium text-[12px] leading-none text-neutral-900 dark:text-white truncate">
                {product.name}
              </span>
            </li>
          ))}
          {rest > 0 && (
            <li className="font-brand font-medium text-[12px] leading-none text-neutral-900 dark:text-white">
              + {rest} {rest === 1 ? 'produto' : 'produtos'}
            </li>
          )}
        </ul>

        <button
          onClick={handleAdd}
          className="mt-auto self-start inline-flex items-center gap-1 font-brand font-semibold text-[12px] leading-none text-primary dark:text-primary-onDark active:opacity-70 transition-opacity"
        >
          {added && <Check size={12} strokeWidth={3} />}
          {added ? 'Adicionado ao carrinho' : 'Adicionar ao carrinho'}
        </button>
      </div>
    </div>
  )
}

export function ReorderCarousel() {
  if (!reorders.length) return null

  return (
    <div className="bg-neutral-100 dark:bg-dark-bg">
      <div className="p-4">
        <p className="font-brand font-bold text-[14px] leading-none text-neutral-900 dark:text-white">Peça de novo</p>
      </div>
      <div className="bg-white dark:bg-dark-surface rounded-[24px] py-4">
        <div className="flex gap-4 px-4 overflow-x-auto hide-scrollbar snap-x snap-mandatory scroll-px-4">
          {reorders.map((order) => <ReorderCard key={order.id} order={order} />)}
        </div>
      </div>
    </div>
  )
}
