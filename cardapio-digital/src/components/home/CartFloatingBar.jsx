import { useNavigate } from 'react-router-dom'
import { ShoppingCart } from 'lucide-react'
import { useCart } from '../../context/CartContext'
import { formatBRL } from '../../data/menu'
import { trackEvent, EVENTS } from '../../lib/amplitude'

export function CartFloatingBar() {
  const navigate = useNavigate()
  const { count, total } = useCart()

  if (count === 0) return null

  return (
    <div className="fixed left-1/2 -translate-x-1/2 w-full max-w-[440px] z-20 px-4 bottom-[82px]">
      <button
        onClick={() => { trackEvent(EVENTS.OPEN_CART, { item_count: count, cart_total: total }); navigate('/carrinho') }}
        className="w-full flex items-center justify-between bg-primary text-white rounded-xl px-4 py-3 active:scale-[0.99] transition-transform"
        style={{ boxShadow: '0 6px 20px rgb(var(--color-primary) / 0.35)' }}
      >
        <div className="flex items-center gap-2">
          <div className="relative">
            <ShoppingCart size={20} />
            <span className="absolute -top-1.5 -right-1.5 min-w-[16px] h-4 px-1 bg-white text-primary rounded-full text-[9px] font-bold flex items-center justify-center">
              {count}
            </span>
          </div>
          <span className="font-brand font-bold text-[14px]">Ver carrinho</span>
        </div>
        <span className="font-brand font-bold text-[14px]">R$ {formatBRL(total)}</span>
      </button>
    </div>
  )
}
