import { useNavigate } from 'react-router-dom'
import { useCart } from '../../context/CartContext'
import { formatBRL } from '../../data/menu'
import { trackEvent, EVENTS } from '../../lib/amplitude'

// Bottom bar do carrinho: aparece na home quando há itens, logo acima da navegação
export function CartFloatingBar() {
  const navigate = useNavigate()
  const { count, total } = useCart()

  if (count === 0) return null

  const openCart = () => {
    trackEvent(EVENTS.OPEN_CART, { item_count: count, cart_total: total })
    navigate('/carrinho')
  }

  return (
    <div
      className="fixed left-1/2 -translate-x-1/2 w-full max-w-[440px] z-20 bottom-[64px] bg-white dark:bg-dark-surface border-t border-neutral-300 dark:border-dark-line flex items-center justify-between gap-3 px-4 py-3 animate-sheet-up"
      style={{ boxShadow: '0 -6px 16px rgba(0,0,0,0.06)' }}
    >
      <div className="min-w-0">
        <p className="font-brand text-neutral-900 dark:text-white leading-tight">
          <b className="font-bold text-[15px]">R$ {formatBRL(total)}</b>
          <span className="text-[13px]"> / {count} {count === 1 ? 'item' : 'itens'}</span>
        </p>
        <p className="font-brand text-[12px] leading-tight text-neutral-700 dark:text-dark-muted mt-0.5">Total sem entrega</p>
      </div>
      <button
        onClick={openCart}
        className="shrink-0 bg-primary text-white rounded-lg px-4 py-3 font-brand font-bold text-[14px] active:scale-[0.98] transition-transform"
      >
        Ver carrinho
      </button>
    </div>
  )
}
