import { Home, ShoppingBag, BadgePercent, ShoppingCart } from 'lucide-react'
import { useNavigate, useLocation } from 'react-router-dom'
import { useCart } from '../../context/CartContext'
import { useOrder } from '../../context/OrderContext'

function HomeActiveIcon() {
  return (
    <svg width="21" height="24" viewBox="0 0 21 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-primary">
      <path d="M18.1862 22H2.81182C2.42964 21.9994 2.06331 21.8449 1.79317 21.5703C1.52304 21.2958 1.37117 20.9236 1.37088 20.5354V12.7293C1.0824 12.7151 0.804801 12.6131 0.57409 12.4366C0.343379 12.2602 0.170205 12.0174 0.0770346 11.7397C-0.0161358 11.4621 -0.0250029 11.1624 0.0515836 10.8796C0.12817 10.5967 0.286676 10.3438 0.506537 10.1536L9.56682 2.34526C9.82697 2.1223 10.1564 2 10.4968 2C10.8372 2 11.1666 2.1223 11.4268 2.34526L20.4925 10.1536C20.7127 10.3442 20.8714 10.5975 20.9482 10.8807C21.025 11.164 21.0162 11.4641 20.9231 11.7422C20.83 12.0204 20.6567 12.2637 20.4259 12.4407C20.195 12.6177 19.9171 12.7202 19.6282 12.7349V20.5366C19.6276 20.9247 19.4755 21.2968 19.2051 21.5711C18.9348 21.8455 18.5683 21.9997 18.1862 22ZM9.05806 16.1496V20.541H11.941V16.1496H9.05806Z" fill="currentColor"/>
    </svg>
  )
}

function OrdersActiveIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-primary">
      <path d="M3.5 21.5L3 6.5H20.5V21.5H3.5Z" fill="currentColor"/>
      <path d="M6 2L3 6V20C3 20.5304 3.21071 21.0391 3.58579 21.4142C3.96086 21.7893 4.46957 22 5 22H19C19.5304 22 20.0391 21.7893 20.4142 21.4142C20.7893 21.0391 21 20.5304 21 20V6L18 2H6Z" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M16 10C16 11.0609 15.5786 12.0783 14.8284 12.8284C14.0783 13.5786 13.0609 14 12 14C10.9391 14 9.92172 13.5786 9.17157 12.8284C8.42143 12.0783 8 11.0609 8 10" stroke="white" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M3 6H21" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  )
}

function PromosActiveIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-primary">
      <g clipPath="url(#promos-clip)">
        <path d="M10.5049 2.18652C11.246 1.47109 12.42 1.47109 13.1611 2.18652C13.9188 2.91814 14.9875 3.23202 16.0205 3.02637C17.0309 2.82503 18.0193 3.46015 18.2559 4.46289C18.4978 5.48809 19.2276 6.3295 20.208 6.71484C21.1668 7.09179 21.6546 8.16041 21.3115 9.13184C20.9608 10.1251 21.1189 11.2278 21.7354 12.082C22.3382 12.9175 22.1712 14.0802 21.3574 14.7119C20.5254 15.3579 20.0634 16.371 20.1201 17.4229C20.1754 18.4514 19.4058 19.3391 18.3799 19.4307C17.3306 19.5242 16.394 20.1264 15.873 21.042C15.3635 21.9375 14.236 22.2679 13.3232 21.79C12.39 21.3014 11.2761 21.3014 10.3428 21.79C9.43002 22.2679 8.30248 21.9375 7.79297 21.042C7.27198 20.1264 6.33541 19.5242 5.28613 19.4307C4.2602 19.3391 3.49063 18.4514 3.5459 17.4229C3.60263 16.371 3.14058 15.3579 2.30859 14.7119C1.49479 14.0802 1.32786 12.9175 1.93066 12.082C2.54709 11.2278 2.70525 10.1251 2.35449 9.13184C2.01143 8.16042 2.49924 7.09179 3.45801 6.71484C4.43837 6.3295 5.16818 5.48809 5.41016 4.46289C5.64675 3.46015 6.6351 2.82503 7.64551 3.02637C8.67848 3.23202 9.74718 2.91814 10.5049 2.18652Z" fill="currentColor" stroke="currentColor" strokeWidth="1.3"/>
        <path d="M15.333 8.5L8.33301 15.5" stroke="white" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M14.583 16C15.2734 16 15.833 15.4404 15.833 14.75C15.833 14.0596 15.2734 13.5 14.583 13.5C13.8927 13.5 13.333 14.0596 13.333 14.75C13.333 15.4404 13.8927 16 14.583 16Z" stroke="white" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M9.08301 10.5C9.77336 10.5 10.333 9.94036 10.333 9.25C10.333 8.55964 9.77336 8 9.08301 8C8.39265 8 7.83301 8.55964 7.83301 9.25C7.83301 9.94036 8.39265 10.5 9.08301 10.5Z" stroke="white" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"/>
      </g>
      <defs>
        <clipPath id="promos-clip">
          <rect width="24" height="24" fill="white"/>
        </clipPath>
      </defs>
    </svg>
  )
}

function CartActiveIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-primary">
      <path d="M18 22C18.5523 22 19 21.5523 19 21C19 20.4477 18.5523 20 18 20C17.4477 20 17 20.4477 17 21C17 21.5523 17.4477 22 18 22Z" fill="currentColor" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M9 22C9.55228 22 10 21.5523 10 21C10 20.4477 9.55228 20 9 20C8.44772 20 8 20.4477 8 21C8 21.5523 8.44772 22 9 22Z" fill="currentColor" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M1 1H4.81818L7.37636 14.3897C7.46365 14.8501 7.70273 15.2636 8.05175 15.5579C8.40077 15.8523 8.83748 16.0086 9.28545 15.9996H18.5636C19.0116 16.0086 19.4483 15.8523 19.7973 15.5579C20.1464 15.2636 20.3854 14.8501 20.4727 14.3897L22 5.99988H5.77273" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M8 15.5L5.5 6H22L20 15.5H8Z" fill="currentColor"/>
    </svg>
  )
}

function NavItem({ icon: Icon, activeIcon: ActiveIcon, label, active, badge, onClick }) {
  return (
    <button
      onClick={onClick}
      className="relative flex flex-col items-center justify-center gap-1 min-w-[56px] pt-4 pb-2 px-1"
    >
      {active && ActiveIcon ? (
        <ActiveIcon />
      ) : (
        <Icon size={24} strokeWidth={2} className="text-neutral-900" />
      )}
      <span className={`font-brand text-[12px] leading-none ${active ? 'font-bold text-primary' : 'font-medium text-neutral-900'}`}>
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
  const { isIdentified, orders } = useOrder()
  const ordersInProgress = isIdentified ? orders.filter(o => o.tab === 'andamento').length : 0

  return (
    <nav className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[440px] z-30 bg-white border-t border-neutral-300">
      <div className="flex items-center justify-between px-4">
        <NavItem icon={Home} activeIcon={HomeActiveIcon} label="Início" active={pathname === '/'} onClick={() => navigate('/')} />
        <NavItem icon={ShoppingBag} activeIcon={OrdersActiveIcon} label="Pedidos" active={pathname.startsWith('/pedidos')} badge={ordersInProgress > 0 ? ordersInProgress : null} onClick={() => navigate('/pedidos')} />
        <NavItem icon={BadgePercent} activeIcon={PromosActiveIcon} label="Promos" active={pathname === '/promos'} badge={3} onClick={() => navigate('/promos')} />
        <NavItem
          icon={ShoppingCart}
          activeIcon={CartActiveIcon}
          label="Carrinho"
          active={pathname === '/carrinho'}
          badge={count > 0 ? count : null}
          onClick={() => navigate('/carrinho')}
        />
      </div>
    </nav>
  )
}
