import { Home, ShoppingBag, BadgePercent, ShoppingCart } from 'lucide-react'
import { useNavigate, useLocation } from 'react-router-dom'
import { useCart } from '../../context/CartContext'

function NavItem({ icon: Icon, label, active, badge, onClick }) {
  return (
    <button
      onClick={onClick}
      className="relative flex flex-col items-center justify-center gap-1 min-w-[56px] pt-4 pb-2 px-1"
    >
      <Icon
        size={24}
        strokeWidth={active ? 2.4 : 2}
        className={active ? 'text-primary' : 'text-neutral-900'}
        fill={active ? 'currentColor' : 'none'}
      />
      <span
        className={`font-brand text-[12px] leading-none ${
          active ? 'font-bold text-primary' : 'font-medium text-neutral-900'
        }`}
      >
        {label}
      </span>
      {badge != null && (
        <span className="absolute top-[10px] left-[32px] min-w-[16px] h-4 px-1 flex items-center justify-center rounded-full bg-primary border border-white">
          <span className="font-brand font-bold text-[10px] leading-none text-white">{badge}</span>
        </span>
      )}
    </button>
  )
}

export function BottomNav() {
  const navigate = useNavigate()
  const { pathname } = useLocation()
  const { count } = useCart()

  return (
    <nav className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[440px] z-30 bg-white border-t border-neutral-300">
      <div className="flex items-center justify-between px-4">
        <NavItem icon={Home} label="Início" active={pathname === '/'} onClick={() => navigate('/')} />
        <NavItem icon={ShoppingBag} label="Pedidos" active={pathname.startsWith('/pedidos')} badge={2} onClick={() => navigate('/pedidos')} />
        <NavItem icon={BadgePercent} label="Promos" active={pathname === '/promos'} badge={2} onClick={() => navigate('/promos')} />
        <NavItem
          icon={ShoppingCart}
          label="Carrinho"
          active={pathname === '/carrinho'}
          badge={count > 0 ? count : null}
          onClick={() => navigate('/carrinho')}
        />
      </div>
    </nav>
  )
}
